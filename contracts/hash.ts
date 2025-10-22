/**
 * Contract source: https://git.io/Jfefs
 *
 * Feel free to let us know via PR, if you find something broken in this contract
 * file.
 */

declare module '@ioc:Adonis/Core/Hash' {
  interface HashersList { // eslint-disable-line
    bcrypt: {
      config: BcryptConfig // eslint-disable-line
      implementation: BcryptContract // eslint-disable-line
    }
    argon: {
      config: ArgonConfig // eslint-disable-line
      implementation: ArgonContract // eslint-disable-line
    }
  }
}
