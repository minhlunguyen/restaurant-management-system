import Helper from 'App/Lib/Common/Helper'

export default class Loggers {
  public static consoleLog(...args) {
    console.log(`[${Helper.getSystemTime().toISOString()}]`, ...args)
  }

  public static consoleError(...args) {
    console.error(`[${Helper.getSystemTime().toISOString()}]`, ...args)
  }
}
