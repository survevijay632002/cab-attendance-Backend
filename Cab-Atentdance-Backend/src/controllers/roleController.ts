// import { validationVerify } from "../middleware/validation/validationVerify"
// import { createRolevalidate } from "../middleware/validation/commonValidation"
// import { CabResponse, createRoleType } from "../types/commonType"
// import { ParamsDictionary } from "express-serve-static-core"
// import { Response, Request } from "express"

// export const createRole = async (req: Request<ParamsDictionary, any, any, createRoleType>, res: Response): Promise<Response> => {
//   try {

//     const validate = await validationVerify(createRolevalidate, req.body)

//     if (!validate.success) {
//       return CabResponse.notFound(res, "Data not found")
//     }

//     const data = validate.data

//     const datas = {
//       roleId: data.roleId,
//       roleName: data.roleName,
//       roleType: data.roleType
//     }

//     const result = await

//   } catch (error) {
//     return CabResponse.internalServerError(res, error)
//   }
// }
