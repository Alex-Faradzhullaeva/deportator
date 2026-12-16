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
        SETTLER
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
        +submit(now)
        +startReview()
        +returnForRevision()
        +resubmit()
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
    }
    class NotificationService {
        +submit(ownerId, notificationId, form, files)
        +get(ownerId, notificationId) Notification
    }
    class RegistrationDocumentController {
        +get(ownerId, notificationId) RegistrationDocument
    }
    class RegistrationDocumentService {
        +get(ownerId, notificationId) RegistrationDocument
    }
    class OfficerService {
        +open(notificationId, officerId)
        +sendForRevision(notificationId, officerId, comment)
        +reject(notificationId, officerId, reason)
        +approve(notificationId, officerId, documentFile)
    }
    class OfficerController {
        +open(notificationId, officerId)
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
    }

    class UserRepository {
        +findByPhone(phone) User
        +save(user)
    }
    class PhoneConfirmationRepository {
        +save(confirmation)
        +latest(phone) PhoneConfirmation
    }
    class DeadlineRuleRepository {
        +findMatching(citizenship, category, wasRegistered, placeChanged) List~DeadlineRule~
    }
    class NotificationRepository {
        +save(notification) notificationId
        +findById(notificationId) Notification
        +addAttachment(notificationId, docType, fileKey)
        +addRevisionRequest(notificationId, request)
        +findOpenRevisionRequest(notificationId) RevisionRequest
        +saveRevisionRequest(request)
        +setRegistrationDocument(notificationId, document)
        +findRegistrationDocument(notificationId) RegistrationDocument
        +findByOwner(ownerId) List~Notification~
    }
    class StatusHistoryRepository {
        +add(notificationId, status, userId)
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
- Репозитории - только доступ к данным: та же сигнатура, что на диаграмме последовательностей (save, addAttachment, add, findMatching), плюс поиск черновика по id и история по уведомлению.
