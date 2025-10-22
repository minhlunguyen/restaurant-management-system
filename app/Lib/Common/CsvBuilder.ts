import Helper from 'App/Lib/Common/Helper'
import Config from '@ioc:Adonis/Core/Config'
export default class CsvBuilder {
  public static csvQuestionnaireList() {
    let fields = [
      {
        label: 'アンケートID', //Questionnaire Id',
        value: '_id',
        default: 'NULL'
      },
      {
        label: 'アンケート回答日', //'Created date',
        value: (row) => Helper.getSystemTimeFormat(row.createdAt, Config.get('constant.datetime.YEAR_MONTH_DATE_DASH'))
      },
      {
        label: '予約ID', //Reservation Id',
        value: 'reservationId'
      },
      {
        label: '会員名', //'Member Name',
        value: 'fullName'
      },
      {
        label: '会員所属会社名', // 'Company name',
        value: (row) => row.companyInfo?.companyName || ''
      },
      {
        label: 'レストランID', //Restaurant Id',
        value: 'restaurantId'
      },
      {
        label: 'レストラン名', // 'Restaurant name',
        value: (row) => row.restaurantInfo?.name || ''
      },
      {
        label: '来店日', //'Visiting date',
        value: (row) =>
          Helper.getSystemTimeFormat(
            row.reservationInfo?.visitingDate,
            Config.get('constant.datetime.YEAR_MONTH_DATE_DASH')
          )
      },
      {
        label: '来店時刻', //'Visiting time',
        value: (row) => row.reservationInfo?.visitingTime || ''
      },
      {
        label: '来店人数', //'numberOfVisitors',
        value: (row) => row.reservationInfo?.numberOfVisitors || ''
      },
      {
        label: '利用総金額（円）', //'Usage Amount',
        value: (row) =>
          row.reservationInfo?.usageAmount ? Helper.formatCurrencyJPY(row.reservationInfo?.usageAmount) : ''
      },
      {
        label: 'Q1:このお店をどの程度、友人や同僚に進めたいですか？', // 'recommendation',
        value: 'recommendation'
      },
      {
        label: 'Q2:お店の雰囲気はいかだでしたか？', // 'atmosphere',
        value: 'atmosphere'
      },
      {
        label: 'Q3:プライバシーは保たれいましたか？', //'privacy',
        value: 'privacy'
      },
      {
        label: 'Q4:スタッフの接客マナーはいかがでしたか？', //'staffManners',
        value: 'staffManners'
      },
      {
        label: 'Q5:スタッフの気配りはいかがでしたか？', //'staffAttentiveness',
        value: 'staffAttentiveness'
      },
      {
        label: 'Q6:料理の量はいかがでしたか？', // 'foodQuantity',
        value: 'foodQuantity'
      },
      {
        label: 'Q7:お料理の味はいかがでしたか？', // 'foodLevel',
        value: 'foodLevel'
      },
      {
        label: 'Q8:会食相手（主賓）の年代をお選びください', // 'mainGuestAge',
        value: (row) => (row.mainGuestAge ? row.mainGuestAge + '代' : '')
      },
      {
        label: 'Q9:会食相手（主賓）とはどのような関係性ですか？', // 'meetingFrequency',
        value: (row) =>
          row.meetingFrequency
            ? Config.get(`constant.QUESTIONNAIRE_MEETINGFREQUENCY_OPTION.${row.meetingFrequency}`)
            : ''
      },
      {
        label: 'Q10:会食相手（主賓）の理解度どの程度ですか？', // 'understandingGuestLevel',
        value: 'understandingGuestLevel'
      },
      {
        label: 'Q11:今回の会食はうまくいきましたか？', // 'rating',
        value: (row) => (row.rating === 1 ? 'はい' : 'いいえ')
      },
      {
        label: 'Q12:フリーコメント', // 'feedback',
        value: (row) => (row.feedback ? row.feedback : '')
      }
    ]
    return { fields }
  }
}
