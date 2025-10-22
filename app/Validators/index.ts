import LoginValidator from 'App/Validators/LoginValidator'
import ForgotPasswordValidator from 'App/Validators/ForgotPasswordValidator'
import ForgotPasswordChangeValidator from 'App/Validators/ForgotPasswordChangeValidator'
import ForgotPasswordCheckValidator from 'App/Validators/ForgotPasswordCheckValidator'
import EmployeeCreateValidator from 'App/Validators/EmployeeCreateValidator'
import EmployeeVerifyValidator from 'App/Validators/EmployeeVerifyValidator'
import UserCreateValidator from 'App/Validators/UserCreateValidator'
import VerifyEmailValidator from 'App/Validators/VerifyEmailValidator'
import RestaurantPayloadValidator from 'App/Validators/RestaurantPayloadValidator'
import RestaurantCreatePayloadValidator from 'App/Validators/RestaurantCreatePayloadValidator'
import OperatorUploadImageValidator from 'App/Validators/OperatorUploadImageValidator'
import OperatorUploadVideoValidator from 'App/Validators/OperatorUploadVideoValidator'
import CompanyCreateValidator from 'App/Validators/CompanyCreateValidator'
import CompanyListSearchValidator from 'App/Validators/CompanyListSearchValidator'
import CourseCreateValidator from 'App/Validators/CourseCreateValidator'
import CourseUpdateValidator from 'App/Validators/CourseUpdateValidator'
import CommonMenuCreateValidator from 'App/Validators/CommonMenuCreateValidator'
import CommonMenuUpdate from 'App/Validators/CommonMenuUpdateValidator'
import DrinkMenuCreateValidator from 'App/Validators/DrinkMenuCreateValidator'
import DrinkMenuUpdateValidator from 'App/Validators/DrinkMenuUpdateValidator'
import PaginationValidator from 'App/Validators/PaginationValidator'
import EmployeeListValidator from 'App/Validators/EmployeeListValidator'
import EmployeeEditValidator from 'App/Validators/EmployeeEditValidator'
import VacantSeatPayloadValidator from 'App/Validators/VacantSeatPayloadValidator'
import EmployeeSettingPasswordValidator from 'App/Validators/EmployeeSettingPasswordValidator'
import ReservationCreateValidator from 'App/Validators/ReservationCreateValidator'
import ReservationChangeStatusValidator from 'App/Validators/ReservationChangeStatusValidator'
import ReservationUpdateValidator from 'App/Validators/ReservationUpdateValidator'
import ReservationChangeAmountValidator from 'App/Validators/ReservationChangeAmountValidator'
import ReservationListSearchValidator from './ReservationListSearchValidator'
import CompanyWideUsageInfoValidator from 'App/Validators/CompanyWideUsageInfoValidator'
import UserChangeEmailValidator from 'App/Validators/UserChangeEmailValidator'
import RestaurantConfirmPaymentValidator from 'App/Validators/RestaurantConfirmPaymentValidator'
import CreateGenerateBillValidator from 'App/Validators/CreateGenerateBillValidator'
import UpdateProfileValidator from 'App/Validators/UpdateProfileValidator'
import RestaurantCheckReservationValidator from 'App/Validators/RestaurantCheckReservationValidator'
import CreateFavouriteValidator from 'App/Validators/CreateFavouriteValidator'
import SearchRestaurantValidator from 'App/Validators/SearchRestaurantValidator'
import RefreshTokenValidator from 'App/Validators/RefreshTokenValidator'
import SearchVacantSeatValidator from 'App/Validators/SearchVacantSeatValidator'
import QuestionnaireCreateValidator from 'App/Validators/QuestionnaireCreateValidator'
import RecommendDateValidator from 'App/Validators/RecommendDateValidator'
import CompanyChangeTabPaymentValidator from 'App/Validators/CompanyChangeTabPaymentValidator'
import OpenHoursValidator from 'App/Validators/OpenHoursValidator'
import RestaurantUpdateClosingDayValidator from 'App/Validators/RestaurantUpdateClosingDayValidator'
import BookingTimeAvailableValidator from 'App/Validators/BookingTimeAvailableValidator'
import RestaurantUpdateGoogleMapValidator from 'App/Validators/RestaurantUpdateGoogleMapValidator'

const Validator = {
  Login: LoginValidator,
  ForgotPassword: ForgotPasswordValidator,
  ForgotPasswordChange: ForgotPasswordChangeValidator,
  ForgotPasswordCheck: ForgotPasswordCheckValidator,
  EmployeeCreate: EmployeeCreateValidator,
  EmployeeVerify: EmployeeVerifyValidator,
  UserCreate: UserCreateValidator,
  VerifyEmail: VerifyEmailValidator,
  CompanyCreate: CompanyCreateValidator,
  CompanyListSearch: CompanyListSearchValidator,
  RestaurantPayload: RestaurantPayloadValidator,
  RestaurantCreatePayload: RestaurantCreatePayloadValidator,
  OperatorUploadImage: OperatorUploadImageValidator,
  OperatorUploadVideo: OperatorUploadVideoValidator,
  CourseCreate: CourseCreateValidator,
  CourseUpdate: CourseUpdateValidator,
  CommonMenuCreate: CommonMenuCreateValidator,
  CommonMenuUpdate: CommonMenuUpdate,
  DrinkMenuCreate: DrinkMenuCreateValidator,
  DrinkMenuUpdate: DrinkMenuUpdateValidator,
  Pagination: PaginationValidator,
  EmployeeList: EmployeeListValidator,
  EmployeeEdit: EmployeeEditValidator,
  EmployeeSettingPassword: EmployeeSettingPasswordValidator,
  ReservationCreate: ReservationCreateValidator,
  ReservationChangeStatus: ReservationChangeStatusValidator,
  ReservationUpdate: ReservationUpdateValidator,
  ReservationChangeAmount: ReservationChangeAmountValidator,
  ReservationListSearch: ReservationListSearchValidator,
  VacantSeatPayload: VacantSeatPayloadValidator,
  CompanyWideUsageInfo: CompanyWideUsageInfoValidator,
  UserChangeEmail: UserChangeEmailValidator,
  RestaurantConfirmPayment: RestaurantConfirmPaymentValidator,
  CreateGenerateBill: CreateGenerateBillValidator,
  UpdateProfile: UpdateProfileValidator,
  RestaurantCheckReservation: RestaurantCheckReservationValidator,
  CreateFavourite: CreateFavouriteValidator,
  SearchRestaurant: SearchRestaurantValidator,
  RefreshToken: RefreshTokenValidator,
  SearchVacantSeat: SearchVacantSeatValidator,
  QuestionnaireCreate: QuestionnaireCreateValidator,
  RecommendDate: RecommendDateValidator,
  CompanyChangeTabPayment: CompanyChangeTabPaymentValidator,
  OpenHours: OpenHoursValidator,
  RestaurantUpdateClosingDay: RestaurantUpdateClosingDayValidator,
  BookingTimeAvailable: BookingTimeAvailableValidator,
  RestaurantUpdateGoogleMap: RestaurantUpdateGoogleMapValidator
}

export default Validator
