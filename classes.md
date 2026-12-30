```mermaid
classDiagram
    class UserRole {
        <<enumeration>>
        OWNER
        OFFICER
    }
    class ForeignerCategory {
        <<enumeration>>
        REGULAR
        HQS
        HQS_FAMILY
        SETTLER
        SETTLER_FAMILY
    }
    class NotificationStatus {
        <<enumeration>>
        DRAFT
        SENT
        UNDER_REVIEW
        UNDER_REVISION
        REGISTERED
        REJECTED
    }
    class DeadlineBase {
        <<enumeration>>
        ENTRY_DATE
        ARRIVAL_DATE
    }

    class User {
        +int id
        +string phone
        +string lastName
        +string firstName
        +string middleName
        +UserRole role
        +bool phoneConfirmed
    }
    class PhoneConfirmation {
        +int userId
        +string code
        +datetime expiresAt
        +datetime confirmedAt
        +verify(code, now) bool
    }
    class Country {
        +string isoCode
        +string name
    }
    class DeadlineRule {
        +string countryIsoCode
        +ForeignerCategory category
        +int deadlineDays
        +DeadlineBase countFrom
        +bool wasRegistered
        +bool placeChanged
        +int priority
        +matches(citizenship, category, wasRegistered, placeChanged) bool
        +baseDate(entryDate, arrivalDate) date
    }
    class Notification {
        +int id
        +int ownerId
        +DeadlineRule rule
        +string foreignerLastName
        +string foreignerFirstName
        +date foreignerBirthDate
        +string citizenship
        +ForeignerCategory category
        +bool wasRegistered
        +bool placeChanged
        +string propertyAddress
        +date entryDate
        +date arrivalDate
        +date deadlineDate
        +NotificationStatus status
        +datetime sentAt
        +update(form)
        +setDeadline(rule, deadlineDate)
        +submit(now)
        +startReview()
        +returnForRevision()
        +resubmit(now)
        +register()
        +reject(reason)
    }
    class StatusHistoryEntry {
        +int notificationId
        +NotificationStatus status
        +int changedBy
        +datetime changedAt
        +string comment
    }
    class RevisionRequest {
        +int id
        +int notificationId
        +int officerId
        +string comment
        +datetime createdAt
        +datetime resolvedAt
        +resolve()
    }
    class Attachment {
        +int notificationId
        +int revisionRequestId
        +string docType
        +string fileKey
        +datetime uploadedAt
    }
    class RegistrationDocument {
        +int notificationId
        +int officerId
        +date issueDate
        +string fileKey
    }

    class NotificationController {
        +submit(ownerId, notificationId, form, files)
        +get(ownerId, notificationId) Notification
        +list(ownerId) List~Notification~
        +history(ownerId, notificationId) List~StatusHistoryEntry~
    }
    class NotificationService {
        +submit(ownerId, notificationId, form, files)
        +get(ownerId, notificationId) Notification
        +list(ownerId) List~Notification~
        +history(ownerId, notificationId) List~StatusHistoryEntry~
    }
    class RegistrationDocumentController {
        +get(ownerId, notificationId) RegistrationDocument
    }
    class RegistrationDocumentService {
        +get(ownerId, notificationId) RegistrationDocument
    }
    class OfficerService {
        +queue() List~Notification~
        +open(notificationId, officerId) Notification, List~Attachment~
        +sendForRevision(notificationId, officerId, comment)
        +reject(notificationId, officerId, reason)
        +approve(notificationId, officerId, documentFile)
    }
    class OfficerController {
        +queue() List~Notification~
        +open(notificationId, officerId) Notification, List~Attachment~
        +sendForRevision(notificationId, officerId, comment)
        +reject(notificationId, officerId, reason)
        +approve(notificationId, officerId, documentFile)
    }
    class AuthService {
        +startRegistration(phone)
        +confirmPhone(phone, code)
        +login(phone, code)
    }
    class SmsSender {
        +send(phone, text)
    }
    class DeadlineCalculator {
        +calculate(citizenship, category, wasRegistered, placeChanged, entryDate, arrivalDate) rule, deadlineDate
    }
    class FileStorage {
        +upload(file) fileKey
        +download(fileKey) file
        +remove(fileKeys)
    }

    class UserRepository {
        +findByPhone(phone) User
        +save(user)
    }
    class PhoneConfirmationRepository {
        +save(confirmation)
        +latest(userId) PhoneConfirmation
    }
    class DeadlineRuleRepository {
        +findMatching(citizenship, category, wasRegistered, placeChanged) List~DeadlineRule~
    }
    class NotificationRepository {
        +save(notification) notificationId
        +findById(notificationId) Notification
        +addAttachment(notificationId, docType, fileKey, revisionRequestId) attachmentId
        +removeAttachments(attachmentIds)
        +addRevisionRequest(notificationId, request)
        +findAttachments(notificationId) List~Attachment~
        +findOpenRevisionRequest(notificationId) RevisionRequest
        +saveRevisionRequest(request)
        +setRegistrationDocument(notificationId, document)
        +findRegistrationDocument(notificationId) RegistrationDocument
        +findByOwner(ownerId) List~Notification~
        +findByStatus(statuses) List~Notification~
    }
    class StatusHistoryRepository {
        +add(notificationId, status, userId, comment)
        +forNotification(notificationId) List~StatusHistoryEntry~
    }

    User --> UserRole
    User --> "0..*" Notification : подаёт
    User --> "0..*" PhoneConfirmation : подтверждает телефон
    Notification --> NotificationStatus
    Notification --> "0..*" StatusHistoryEntry : история статусов
    Notification --> "0..*" Attachment : копии документов
    Notification --> "*" RevisionRequest : доработка
    Notification --> "0..1" RegistrationDocument : результат
    RevisionRequest --> "0..*" Attachment : дослано по запросу
    Country --> "0..*" DeadlineRule : правило срока
    Country --> "0..*" Notification : гражданство
    DeadlineRule --> "0..*" Notification : применён
    DeadlineRule --> ForeignerCategory

    NotificationController --> NotificationService
    NotificationService --> NotificationRepository
    NotificationService --> StatusHistoryRepository
    NotificationService --> DeadlineCalculator
    NotificationService --> FileStorage
    RegistrationDocumentController --> RegistrationDocumentService
    RegistrationDocumentService --> NotificationRepository
    RegistrationDocumentService --> FileStorage
    OfficerController --> OfficerService
    OfficerService --> NotificationRepository
    OfficerService --> StatusHistoryRepository
    OfficerService --> FileStorage
    DeadlineCalculator --> DeadlineRuleRepository
    DeadlineRuleRepository --> DeadlineRule
    AuthService --> UserRepository
    AuthService --> PhoneConfirmationRepository
    AuthService --> SmsSender
```

## Пояснения

Диаграмма классов покрывает тот же юзкейс "Отправить уведомление о постановке на учёт" (от подачи до результата), что и диаграммы последовательностей, плюс вход по телефону.

- Сущности включают в себя поведение: **Notification** сам управляет своей жизнью — переводит себя из статуса в статус (submit, startReview, returnForRevision, resubmit, register, reject) и хранит дату отправки, **DeadlineRule** сам отвечает, подходит ли он по четырём признакам (matches), и знает, от какой даты считать срок (baseDate), **PhoneConfirmation** проверяет код и срок его действия.
- Ответственность размазана по слоям: **NotificationController** принимает запрос и проверяет роль, **NotificationService** ведёт подачу (та же логика, что на диаграмме последовательностей: сначала черновик, файлы в S3 через **FileStorage**, и только потом статус "отправлено" и запись в истории), **OfficerService** ведёт рассмотрение — открытие, доработка с запросом, отказ или загрузка документа о постановке, **AuthService** делает регистрацию и вход по телефону с SMS-кодом.
- **DeadlineCalculator** не дублирует правила: он берёт у **DeadlineRuleRepository** подходящие правила, выбирает с наибольшим priority и считает срок от даты, которую подсказало само правило (въезд или прибытие).
- Пересечение п. 1.1 и 1.2 для ВКС (и членов семьи ВКС) решается не priority, а признаками самого правила: для ВКС заведено отдельное правило на каждую пару wasRegistered/placeChanged, и matches пропускает только правило с теми же значениями. Например, ВКС раньше стоял на учёте и сменил место пребывания (wasRegistered = true, placeChanged = true): ему подходит только правило "30 дней от даты прибытия по новому адресу", правило "90 дней от въезда" заведено с другими признаками и в список findMatching не попадает. Priority нужен там, где правил реально несколько, например правило конкретной страны и общее правило "все остальные страны" на 7 дней.
- Репозитории - только доступ к данным: та же сигнатура, что на диаграмме последовательностей (save, addAttachment, add, findMatching), плюс поиск черновика по id и история по уведомлению.
- Свои услуги собственник смотрит через **NotificationController**: list(ownerId) отдаёт все его уведомления (через findByOwner), а history(ownerId, notificationId) - историю статусов одного уведомления (через forNotification). В обоих случаях сервис проверяет, что уведомление принадлежит этому собственнику.
- Сотрудник берёт уведомления через **OfficerController**.queue (очередь общая для всех сотрудников): OfficerService выбирает их через findByStatus по статусам "отправлено" и "на рассмотрении", дальше сотрудник открывает нужное (open). Если уведомление было в статусе "отправлено", open вызывает у него startReview(), оно переходит в "на рассмотрении", и это пишется в историю через StatusHistoryRepository.add. Сотрудник получает данные уведомления и список вложений через findAttachments, а сами файлы скачивает из S3 через FileStorage.download(fileKey), после этого выносит решение. OfficerController, как и NotificationController, сначала проверяет роль, только с ролью officer запрос идёт дальше.
- В **StatusHistoryRepository.add** передаётся comment. Когда сотрудник отказывает или отправляет на доработку, OfficerService пишет туда причину отказа или комментарий доработки, и они попадают в StatusHistoryEntry.comment, где их видит собственник в истории. Для остальных статусов comment пустой.
- Файлы, досланные по запросу на доработку, сохраняются через addAttachment с revisionRequestId открытого запроса, при первой подаче он пустой.
- Если при подаче загрузка какого-то файла упала, NotificationService откатывает эту подачу, как на диаграмме последовательностей: удаляет уже добавленные вложения через NotificationRepository.removeAttachments (по id, которые вернул addAttachment) и уже загруженные файлы из S3 через FileStorage.remove. Поэтому при повторной подаче вложения не дублируются.
