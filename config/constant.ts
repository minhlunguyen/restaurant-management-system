import Env from '@ioc:Adonis/Core/Env'

export const datetime = {
  TIMEZONE: 'UTC',
  FORMAT: 'YYYY-MM-DD HH:mm:ss',
  YEAR_MONTH_DATE: 'YYYY/MM/DD',
  YEAR_MONTH_DATE_DASH: 'YYYY-MM-DD',
  HOUR_MINUTE: 'HH:mm',
  YEAR_MONTH_DATE_HOUR: 'YYYY/MM/DD HH:mm',
  FORMAT_ONLY_DATE: 'YYYY-MM-DD 00:00:00',
  YEAR_MONTH_DATE_HOUR_VN: 'DD/MM/YYYY HH:mm',
  YEAR_MONTH_DATE_VN: 'DD/MM/YYYY',
  VN_TIMEZONE: 7
}

export const employee = {
  PASSWORD_RULE: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d#?!@$%^&*-]{8,}$',
  EMAIL_RULE:
    '^(([^<>()\\[\\]\\\\.,;:\\s@"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
  EXPIRED_TIME: 60, // number of minutes
  PASSWORD_MIN: 8,
  VIETNAMESE_FORMAT_RULE: '[\u00C0-\u1EF9]',
  GENDER: {
    MALE: 0,
    FEMALE: 1,
    OTHER: 2
  },
  PHONE:
    '^(?:[0]\\d{9}|[0]\\d{1}[0]\\d{8}|[0](\\d{1}-\\d{4}|\\d{2}-\\d{3}|\\d{3}-\\d{2}|\\d{4}-\\d{1}|\\d{1}[0]-\\d{4})-\\d{4})$',
  STATUS: {
    ACTIVE: 'active',
    INVITING: 'inviting'
  },
  REFESH_TOKEN_LENGTH: 100,
  VERIFY_TOKEN_LENGTH: 100,
  VERIFY_EMAIL_EXPIRED: 24, // 24 hours
  MAXLENGTH_RULE: {
    LASTNAME: 10,
    FIRSTNAME: 10,
    LOCATION: 10
  },
  EMPLOYEE_STATUS: {
    REGULAR: 'regular',
    TEMPORARY: 'temporary',
    CONTRACT: 'contract'
  },
  SENT_EMAIL: {
    PENDING: 0,
    SENT: 1,
    ERROR: 2
  },
  ALLOW_UPLOAD_EXTENSION: {
    'text/csv': '.csv'
  },
  LOGIN_DETECT: {
    FIRST_TIME: 1,
    OTHER: 0
  },
  REFRESH_TOKEN: 24 * 3600 * 30 // 1 month
}

export const system = {
  MAIL_FROM: Env.get('MAIL_FROM'),
  TOKEN_LENGTH: 40 // length of random characters
}

export const pagination = {
  PAGE: Env.get('PAGE', 1),
  LIMIT: Env.get('LIMIT', 20),
  ALL: false
}

export const thumbnailSize = {
  CHEF: {
    PROFILE: {
      width: 500,
      height: 500
    },
    PR: {
      width: 1140,
      height: 1140
    }
  },
  RESTAURANT: {
    IMAGE: {
      width: 1140,
      height: 1140
    }
  },
  COMPANY: {
    IMAGE: {
      width: 1140,
      height: 1140
    }
  }
}

export const imageMineType = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/heic': '.heic',
  'image/heif': '.heif'
}

export const imageMaxSize = 5000 // 5MB
export const videoMaxSize = 10000 // 10MB

export const dateSettings = {
  START_OF_WEEK: 'Monday',
  DATE_TYPE: {
    DAY: 'day',
    WEEK: 'week',
    MONTH: 'month'
  }
}

export const inquirySettings = {
  STATUS: {
    OPEN: 'open',
    REPLIED: 'replied'
  }
}
export const ROLE_USER = {
  ADMIN: 'admin',
  COMPANY: 'company',
  RESTAURANT: 'restaurant',
  EMPLOYEE: 'employee'
}
export const RESERVATION_STATUS_JSON = {
  Reserved: 'Reserved',
  Arrived: 'Arrived',
  Canceled: 'Canceled'
}
export const BILL_STATUS_JSON = {
  PreApp: 'PreApp',
  InApp: 'InApp',
  Paid: 'Paid'
}
export const BILL_COMPANY_STATUS_JSON = {
  BeforeRequest: 'BeforeRequest',
  InProgress: 'InProgress',
  PaidIn: 'PaidIn'
}
export const PAYMENT_METHOD = {
  local: 'local',
  tab: 'tab'
}
export const PURPOSE = {
  expense: 'expense',
  privacy: 'privacy'
}
export const AUTH0_CONFIG = {
  AUTH0_MANAGEMENT_GRANT_TYPE: 'client_credentials',
  AUTH0_MANAGEMENT_TOKEN_LIFETIME: '3600'
}

export const RESTAURANT_CHECK_POINT = {
  roomType: ['Phòng riêng', 'Phòng VIP', 'Phòng thường', 'Quầy bar'],
  tableType: ['Bàn chữ L', 'Bàn đối diện', 'Ghế sofa'],
  smokeSpace: ['Có khu vực hút thuốc', 'Không có khu vực hút thuốc'],
  gift: ['Có thể mang quà', 'Không thể mang quà'],
  taxi: ['Có thể gọi taxi', 'Không thể gọi taxi'],
  bill: ['Thanh toán bằng hóa đơn', 'Không thanh toán bằng hóa đơn']
}

export const RESTAURANT_PURPOSE = ['Thương lượng', 'Giao lưu', 'Ký hợp đồng', 'Tuyển dụng', 'Khác']
export const RESTAURANT_OFFDAY = ['Mon', 'Tue', 'Wed', 'Thus', 'Fri', 'Sat', 'Sun']
export const SEAT_TYPE = ['Private', 'Table', 'Counter']

export const USER_STATUS = {
  ACTIVE: 'active',
  INVITING: 'inviting'
}
export const RESERVATION_STATUS_DISABLE_ACTION = ['Arrived']
export const RESERVATION_SUBTRACT_MONTH = 12
export const RESERVATION_DISCOUNT = 30
export const RELEASE_DATE = Env.get('RELEASE_DATE', '2022-01-01')
export const AUTH0 = {
  NAMESPACE_EMAIL: 'http://restaurant-system/email'
}
export const CRON_JOB = {
  GENERATE_BILL_MONTH: '1 0 15 * * *', //Every day at 15:00:00(UTC), 22:00:00(VN), check day end of month
  DELETE_RESTAURANT_CLOSING_DAY: '1 0 0 * * *', //every day
  REMIND_RESERVATION: '1 0 0 * * *' //every day
}
export const DISPLAY_FULLDAY_OF_WEEK = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
export const DISPLAY_DAY_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const PRICE_PERCENT_DISCOUNT = 0.3 //discount 30%
export const PRICE_PERCENT_VAT = 1.1 //10%
export const VACANT_SEAT = {
  TIME_LIMIT: 2
}
export const RESTAURANT_FIELD_REQUIRED = [
  'name',
  'email',
  'area',
  'purpose',
  'nearestStation',
  'prefecture',
  'city',
  'address',
  'building',
  'phone',
  'openingHours',
  'genre',
  'nightBudgetMin',
  'nightBudgetMax'
]

export const QUESTIONNAIRE_MEETINGFREQUENCY_OPTION = {
  1: 'Lần đầu gặp',
  2: 'Gặp trong công việc',
  3: 'Gặp ngoài giờ làm việc',
  4: 'Gặp cả trong và ngoài công việc'
}
export const VN_UTC = 7
export const BILL_RESERVATION_PDF_LIMIT = 99999
export const VAT_FEE = 0.1 // 10%
export const DAY_OF_OPEN_HOURS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
export const PURPOSE_TEXT = {
  expense: 'Sử dụng chi phí công ty',
  privacy: 'Sử dụng cá nhân'
}
export const PAYMENT_METHOD_TEXT = {
  local: 'Thanh toán tại chỗ',
  tab: 'Thanh toán sau'
}
export const CRON_NAME = {
  generateBill: 'GENERATE_BILL_MONTH',
  deleteRestaurantClosingDay: 'DELETE_RESTAURANT_CLOSING_DAY',
  remindReservation: 'REMIND_RESERVATION'
}
export const CRON_TIME_EXIST = {
  generateBill: 3600000, //60 minutes
  deleteRestaurantClosingDay: 3600000, //60 minutes
  remindReservation: 3600000 //60 minutes
}
export const BRAND_NAME = 'Restaurant Management System'
export const BRAND_EMAIL = 'admin@restaurant-system.com'
