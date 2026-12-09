```mermaid
sequenceDiagram
    actor Owner as Собственник
    participant NC as NotificationController
    participant NS as NotificationService
    participant DC as DeadlineCalculator
    participant DRR as DeadlineRuleRepository
    participant FS as FileStorage
    participant NR as NotificationRepository
    participant SHR as StatusHistoryRepository

    Owner->>NC: POST /notifications (данные формы, файлы)
    NC->>NC: проверить, что роль owner
    NC->>NS: submit(ownerId, notificationId, form, files)

    alt Файлы не приложены
        NS-->>NC: ошибка "нужны копии документов"
        NC-->>Owner: 400, сообщение об ошибке
    else Файлы приложены
        opt Повторная подача черновика
            NS->>NR: findById(notificationId)
            NR-->>NS: черновик
            NS->>NS: сверить ownerId черновика с ownerId запроса
            opt Чужой черновик
                NS-->>NC: ошибка "нет доступа к уведомлению"
                NC-->>Owner: 403, сообщение об ошибке
            end
        end
        NS->>DC: calculate(citizenship, category, wasRegistered, placeChanged, entryDate, arrivalDate)
        DC->>DRR: findMatching(citizenship, category, wasRegistered, placeChanged)
        DRR-->>DC: подходящие правила
        DC->>DC: взять правило с наибольшим priority
        DC->>DC: deadline = дата отсчёта + deadlineDays
        DC-->>NS: rule, deadlineDate

        NS->>NR: save(notification) со статусом "черновик"
        NR-->>NS: notificationId
        loop Для каждого файла
            NS->>FS: upload(file)
            break Загрузка файла не удалась
                FS-->>NS: ошибка загрузки
                NS-->>NC: ошибка, notificationId черновика
                NC-->>Owner: 400, номер черновика
            end
            FS-->>NS: fileKey
            NS->>NR: addAttachment(notificationId, docType, fileKey)
        end
        NS->>NR: установить статус "отправлено"
        NS->>SHR: add(notificationId, "отправлено", ownerId)
        NS->>NS: overdue = deadlineDate < дата(sentAt)
        NS-->>NC: notification, overdue
        NC-->>Owner: 201, номер уведомления, срок постановки, признак просрочки
    end
```

## Пояснения

Выбран юзкейс "Отправить уведомление о постановке на учёт" (вместе с включёнными в него "Определить сроки по гражданству" и "Прикрепить копии документов").

- **NotificationController** принимает запрос от собственника, проверяет его роль и передаёт данные в сервис.
- **NotificationService** отвечает за подачу уведомления: проверяет, что документы приложены, сохраняет уведомление, файлы и запись в истории статусов. Если документов нет, уведомление не создаётся и собственник получает ошибку. Уведомление сначала сохраняется в статусе «черновик», и только после того, как все файлы загружены и вложения записаны, статус меняется на «отправлено». Если загрузка какого-то файла упала, FileStorage возвращает ошибку, подача не завершается: уведомление остаётся черновиком, статус «отправлено» не присваивается, а собственнику возвращается 400 с номером черновика — по нему он сможет дослать файлы и отправить снова. Повторная отправка идёт в тот же submit с notificationId черновика: сервис загружает черновик у NotificationRepository через findById и обновляет его данные и вложения (save найденного черновика меняет его, а не создаёт новый), если id пустой — создаёт новый черновик. Перед обновлением сервис сверяет владельца черновика с ownerId из запроса: если черновик принадлежит другому собственнику, подача отклоняется с ошибкой доступа и данные не меняются.
- **DeadlineCalculator** выбирает правило срока через **DeadlineRuleRepository** по гражданству, категории иностранца, тому, состоял ли он раньше на учёте, и тому, меняет ли он место пребывания (placeChanged). Без placeChanged нельзя отличить переезд ранее учтённого иностранца от нового въезда, а по п. 1.2 от этого зависит дата отсчёта. Если подходит несколько правил (например, общее правило для всех стран и конкретное для страны), берётся правило с большим приоритетом. Дата отсчёта зависит от правила: дата въезда или дата прибытия.
- Если рассчитанный срок уже прошёл, уведомление всё равно принимается, потому что встать на учёт нужно в любом случае. Признак считается из deadline_date и даты отправки sent_at без учёта времени, чтобы подача в последний день срока не считалась просрочкой, и возвращается собственнику в ответе, чтобы фронт показал предупреждение. То же справедливо и для сотрудника.
- **FileStorage** загружает файлы в S3 и возвращает fileKey, а в БД через **NotificationRepository** записываются только эти ключи (ATTACHMENT).
- **StatusHistoryRepository** добавляет первую запись в историю статусов, по ней потом собственник видит, как менялся статус.
