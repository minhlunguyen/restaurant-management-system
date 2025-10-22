/**
 * Contract source: https://git.io/JBt3I
 *
 * Feel free to let us know via PR, if you find something broken in this contract
 * file.
 */

declare module '@ioc:Adonis/Core/Drive' {
  interface DisksList { // eslint-disable-line
    local: {
      config: LocalDriverConfig // eslint-disable-line
      implementation: LocalDriverContract // eslint-disable-line
    }
    s3: {
      config: S3DriverConfig // eslint-disable-line
      implementation: S3DriverContract // eslint-disable-line
    }
    // gcs: {
    //   config: GcsDriverConfig
    //   implementation: GcsDriverContract
    // }
  }
}
