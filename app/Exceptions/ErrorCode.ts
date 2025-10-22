export default class ErrorCode {
  public static INTERNAL = {
    code: 'E_UNKNOWN',
    msg: 'error_internal'
  }
  public static UNAUTH = {
    code: 'E_UNAUTHORIZED',
    msg: 'error_unauth'
  }
  public static VALIDATOR = {
    code: 'E_VALIDATION_FAILURE',
    msg: 'error_validator'
  }
  public static EMPLOYEE_EXIST = {
    code: 'E_EMPLOYEE_EXIST',
    msg: 'error_employee_exist'
  }
  public static EMPLOYEE_ADD = {
    code: 'E_EMPLOYEE_ADD',
    msg: 'error_employee_add'
  }
  public static EMPLOYEE_DELETE = {
    code: 'E_EMPLOYEE_DELETE',
    msg: 'error_employee_delete'
  }
  public static EMPLOYEE_HAS_BEEN_DELETED = {
    code: 'E_EMPLOYEE_DELETE',
    msg: 'error_employee_has_been_deleted'
  }
  public static EMPLOYEE_EDIT = {
    code: 'E_EMPLOYEE_EDIT',
    msg: 'error_employee_edit'
  }
  public static COMPANY_NOT_FOUND = {
    code: 'E_COMPANY_NOT_FOUND',
    msg: 'error_company_not_found'
  }
  public static EMPLOYEE_SETTING_PASSWORD = {
    code: 'E_EMPLOYEE_SETTING_PASSWORD',
    msg: 'error_employee_setting_password'
  }
  public static EMPLOYEE_CSV_IMPORT = {
    code: 'E_EMPLOYEE_CSV_IMPORT',
    msg: 'error_employee_csv_import'
  }
  public static EMPLOYEE_CSV_UPLOAD = {
    code: 'E_EMPLOYEE_CSV_UPLOAD',
    msg: 'error_employee_csv_upload'
  }
  public static COMPANY_ADD = {
    code: 'E_COMPANY_ADD',
    msg: 'error_company_add'
  }
  public static COMPANY_EXIST = {
    code: 'E_COMPANY_EXIST',
    msg: 'error_company_exist'
  }
  public static COMPANY_EDIT = {
    code: 'E_COMPANY_EDIT',
    msg: 'error_company_edit'
  }
  public static COMPANY_CHANGE_TAB_PAYMENT_METHOD = {
    code: 'E_COMPANY_CHANGE_TAB_PAYMENT_METHOD',
    msg: 'error_company_change_tab_payment_method'
  }
  public static COMPANY_DELETE = {
    code: 'E_COMPANY_DELETE',
    msg: 'error_company_delete'
  }
  public static USER_DELETE = {
    code: 'E_USER_DELETE',
    msg: 'error_user_delete'
  }
  public static USER_EXIST = {
    code: 'E_USER_EXIST',
    msg: 'error_user_exist'
  }
  public static USER_CHANGE_EMAIL_ERROR = {
    code: 'USER_CHANGE_EMAIL_ERROR',
    msg: 'error_user_change_email'
  }
  public static USER_ROLE = {
    code: 'E_USER_ROLE',
    msg: 'error_user_role'
  }
  public static USER_ADD = {
    code: 'E_USER_ADD',
    msg: 'error_user_add'
  }
  public static USER_VERIFY = {
    code: 'E_USER_VERIFY',
    msg: 'error_user_verify'
  }
  public static EMPLOYEE_NOT_EXIST = {
    code: 'E_EMPLOYEE_NOT_EXIST',
    msg: 'error_user_not_exist'
  }
  public static USER_FORGET_PASSWORD = {
    code: 'E_USER_FORGET_PASSWORD',
    msg: 'error_user_forget_password'
  }
  public static TOKEN_EXPIRED_TIME = {
    code: 'E_TOKEN_EXPIRED_TIME',
    msg: 'error_token_expired_time'
  }
  public static TOKEN_INVALID = {
    code: 'E_TOKEN_INVALID',
    msg: 'error_token_invalid'
  }
  public static MAILER_SEND_ERROR = {
    code: 'E_MAILER_SEND_ERROR',
    msg: 'error_mailer_send'
  }
  public static MAILER_SEND_FROM_ERROR = {
    code: 'E_MAILER_SEND_FROM_ERROR',
    msg: 'error_mailer_send_from'
  }
  public static UNAUTH_EXPIRED_TOKEN = {
    code: 'E_UNAUTH_EXPIRED_TOKEN',
    msg: 'error_unauth_expired_token'
  }
  public static UNAUTH_ACCESS_DENINED = {
    code: 'E_UNAUTH_ACCESS_DENINED',
    msg: 'error_unauth_access_denined'
  }
  public static EXECUTE_QUERY_ERROR = {
    code: 'E_EXECUTE_QUERY_ERROR',
    msg: 'error_execute_query'
  }
  public static EMAIL_EXIST = {
    code: 'E_EMAIL_EXIST',
    msg: 'error_email_exist'
  }
  public static PHONE_EXIST = {
    code: 'E_PHONE_EXIST',
    msg: 'error_phone_exist'
  }
  public static UPLOAD_IMAGE_TYPE_NO_SUPPORT = {
    code: 'E_UPLOAD_IMAGE_TYPE_NO_SUPPORT',
    msg: 'error_upload_image_type_no_support'
  }
  public static UPLOAD_IMAGE_LIMIT_SIZE = {
    code: 'E_UPLOAD_IMAGE_LIMIT_SIZE',
    msg: 'error_upload_image_limit_size'
  }
  public static UPLOAD_VIDEO_LIMIT_SIZE = {
    code: 'E_UPLOAD_VIDEO_LIMIT_SIZE',
    msg: 'error_upload_video_limit_size'
  }
  public static OBJECT_ID_INVALID = {
    code: 'E_ID_INVALID',
    msg: 'error_object_id_invalid'
  }
  public static USER_NOT_VERIFY_PHONE_YET = {
    code: 'E_USER_NOT_VERIFY_PHONE_YET',
    msg: 'error_user_verify_phone'
  }
  public static VERIFY_TOKEN_EMAIL_EXPIRED = {
    code: 'E_VERIFY_TOKEN_EMAIL_EXPIRED',
    msg: 'error_verify_token_email_expired'
  }
  public static USER_HAS_BEEN_INACTIVE = {
    code: 'E_USER_HAS_BEEN_INACTIVE',
    msg: 'error_user_has_been_inactive'
  }
  public static USER_HAS_BEEN_ACTIVE = {
    code: 'E_USER_HAS_BEEN_ACTIVE',
    msg: 'error_user_has_been_active'
  }
  public static ERROR_AUTH0_API = {
    code: 'BAD_REQUEST',
    msg: 'bad_request'
  }
  public static RESTAURANT_NOT_FOUND = {
    code: 'E_RESTAURANT_NOT_FOUND',
    msg: 'error_restaurant_not_found'
  }
  public static RESTAURANT_EXIST = {
    code: 'E_RESTAURANT_EXIST',
    msg: 'error_restaurant_exist'
  }
  public static RESTAURANT_ADD = {
    code: 'E_RESTAURANT_ADD',
    msg: 'error_restaurant_add'
  }
  public static RESTAURANT_EDIT = {
    code: 'E_RESTAURANT_EDIT',
    msg: 'error_restaurant_edit'
  }
  public static RESTAURANT_DELETE = {
    code: 'E_RESTAURANT_DELETE',
    msg: 'error_restaurant_delete'
  }
  public static COURSE_NOT_FOUND = {
    code: 'E_COURSE_NOT_FOUND',
    msg: 'error_course_not_found'
  }
  public static COURSE_EXIST = {
    code: 'E_COURSE_EXIST',
    msg: 'error_course_exist'
  }
  public static COURSE_ADD = {
    code: 'E_COURSE_ADD',
    msg: 'error_course_add'
  }
  public static COURSE_EDIT = {
    code: 'E_COURSE_EDIT',
    msg: 'error_course_edit'
  }
  public static COURSE_DELETE = {
    code: 'E_COURSE_DELETE',
    msg: 'error_course_delete'
  }
  public static COMMON_MENU_NOT_FOUND = {
    code: 'E_COMMON_MENU_NOT_FOUND',
    msg: 'error_common_menu_not_found'
  }
  public static COMMON_MENU_EXIST = {
    code: 'E_COMMON_MENU_EXIST',
    msg: 'error_common_menu_exist'
  }
  public static COMMON_MENU_ADD = {
    code: 'E_COMMON_MENU_ADD',
    msg: 'error_common_menu_add'
  }
  public static COMMON_MENU_EDIT = {
    code: 'E_COMMON_MENU_EDIT',
    msg: 'error_common_menu_edit'
  }
  public static COMMON_MENU_DELETE = {
    code: 'E_COMMON_MENU_DELETE',
    msg: 'error_common_menu_delete'
  }
  public static VACANT_SEAT_NOT_FOUND = {
    code: 'E_VACANT_SEAT_NOT_FOUND',
    msg: 'error_vacant_seat_not_found'
  }
  public static COURSE_MENU_NOT_FOUND = {
    code: 'E_COURSE_MENU_NOT_FOUND',
    msg: 'error_course_menu_not_found'
  }
  public static VACANT_SEAT_ADD = {
    code: 'E_VACANT_SEAT_ADD',
    msg: 'error_vacant_seat_add'
  }
  public static VACANT_SEAT_EDIT = {
    code: 'E_VACANT_SEAT_EDIT',
    msg: 'error_vacant_seat_edit'
  }
  public static VACANT_SEAT_DELETE = {
    code: 'E_VACANT_SEAT_DELETE',
    msg: 'error_vacant_seat_delete'
  }
  public static VACANT_SEAT_HAS_BOOKED = {
    code: 'VACANT_SEAT_HAS_BOOKED',
    msg: 'error_vacant_seat_has_booked'
  }
  public static DRINK_MENU_NOT_FOUND = {
    code: 'E_DRINK_MENU_NOT_FOUND',
    msg: 'error_drink_menu_not_found'
  }
  public static DRINK_MENU_EXIST = {
    code: 'E_DRINK_MENU_EXIST',
    msg: 'error_drink_menu_exist'
  }
  public static DRINK_MENU_ADD = {
    code: 'E_DRINK_MENU_ADD',
    msg: 'error_drink_menu_add'
  }
  public static DRINK_MENU_EDIT = {
    code: 'E_DRINK_MENU_EDIT',
    msg: 'error_drink_menu_edit'
  }
  public static DRINK_MENU_DELETE = {
    code: 'E_DRINK_MENU_DELETE',
    msg: 'error_drink_menu_delete'
  }
  public static RESERVATION_NOT_FOUND = {
    code: 'E_RESERVATION_NOT_FOUND',
    msg: 'error_reservation_not_found'
  }
  public static RESERVATION_EXIST = {
    code: 'E_RESERVATION_EXIST',
    msg: 'error_reservation_exist'
  }
  public static RESERVATION_ADD = {
    code: 'E_RESERVATION_ADD',
    msg: 'error_reservation_add'
  }
  public static RESERVATION_EDIT = {
    code: 'E_RESERVATION_EDIT',
    msg: 'error_reservation_edit'
  }
  public static RESERVATION_CHANGE_STATUS = {
    code: 'E_RESERVATION_CHANGE_STATUS',
    msg: 'error_reservation_change_status'
  }
  public static RESERVATION_CHANGE_AMOUNT = {
    code: 'E_RESERVATION_CHANGE_AMOUNT',
    msg: 'error_reservation_change_amount'
  }
  public static GENERATE_BILL = {
    code: 'E_GENERATE_BILL_ERROR',
    msg: 'error_generate_bill_error'
  }
  public static LIST_BILL_RESTAURANT = {
    code: 'E_LIST_BILL_RESTAURANT_ERROR',
    msg: 'error_list_bill_restaurant_error'
  }
  public static LIST_BILL_COMPANY = {
    code: 'E_LIST_BILL_COMPANY_ERROR',
    msg: 'error_list_bill_company_error'
  }
  public static BILL_DETAIL_COMPANY = {
    code: 'E_BILL_DETAIL_COMPANY_ERROR',
    msg: 'error_bill_detail_company_error'
  }
  public static BILL_DETAIL_RESTAURANT = {
    code: 'E_BILL_DETAIL_RESTAURANT_ERROR',
    msg: 'error_bill_detail_restaurant_error'
  }
  public static CONFIRM_BILL = {
    code: 'E_CONFIRM_BILL_ERROR',
    msg: 'error_confirm_bill_error'
  }
  public static BILL_NOT_FOUND = {
    code: 'E_BILL_NOT_FOUND',
    msg: 'error_bill_not_found'
  }
  public static BILL_CHANGE_STATUS = {
    code: 'E_BILL_CHANGE_STATUS',
    msg: 'error_bill_change_status'
  }
  public static FAVOURITE_NOT_FOUND = {
    code: 'E_FAVOURITE_NOT_FOUND',
    msg: 'error_favourite_not_found'
  }
  public static FAVOURITE_EXIST = {
    code: 'E_FAVOURITE_EXIST',
    msg: 'error_favourite_exist'
  }
  public static FAVOURITE_ADD = {
    code: 'E_FAVOURITE_ADD',
    msg: 'error_favourite_add'
  }
  public static FAVOURITE_DELETE = {
    code: 'E_FAVOURITE_DELETE',
    msg: 'error_favourite_delete'
  }
  public static QUESTIONNAIRE_NOT_FOUND = {
    code: 'E_QUESTIONNAIRE_NOT_FOUND',
    msg: 'error_questionnaire_not_found'
  }
  public static QUESTIONNAIRE_EXIST = {
    code: 'E_QUESTIONNAIRE_EXIST',
    msg: 'error_questionnaire_exist'
  }
  public static QUESTIONNAIRE_ADD = {
    code: 'E_QUESTIONNAIRE_ADD',
    msg: 'error_questionnaire_add'
  }
  public static OPEN_HOURS_NOT_FOUND = {
    code: 'E_OPEN_HOURS_NOT_FOUND',
    msg: 'error_open_hours_not_found'
  }
  public static OPEN_HOURS_ADD = {
    code: 'E_OPEN_HOURS_ADD',
    msg: 'error_open_hours_add'
  }
  public static OPEN_HOURS_DELETE = {
    code: 'E_OPEN_HOURS_DELETE',
    msg: 'error_open_hours_delete'
  }
  public static RESTAURANT_HAS_RESERVATION = {
    code: 'E_RESTAURANT_HAS_RESERVATION',
    msg: 'error_restaurant_has_reservation'
  }
  public static RESTAURANT_CLOSING_DAY_EXIST = {
    code: 'E_RESTAURANT_CLOSING_DAY_EXIST',
    msg: 'error_restaurant_closing_day_exist'
  }
  public static RESTAURANT_CLOSING_DAY_INVALID = {
    code: 'E_RESTAURANT_CLOSING_DAY_INVALID',
    msg: 'error_restaurant_closing_day_invalid'
  }
  public static RESTAURANT_UPDATE_CLOSING_DAY = {
    code: 'E_RESTAURANT_UPDATE_CLOSING_DAY',
    msg: 'error_restaurant_update_closing_day'
  }
  public static RESTAURANT_UPDATE_GOOGLE_MAP = {
    code: 'E_RESTAURANT_UPDATE_GOOGLE_MAP',
    msg: 'error_restaurant_update_google_map'
  }
  public static RESTAURANT_DELETE_CLOSING_DAY = {
    code: 'E_RESTAURANT_DELETE_CLOSING_DAY',
    msg: 'error_restaurant_delete_closing_day'
  }
}
