/**
 * @swagger
 * components:
 *   schemas:
 *     create:
 *       UserCreate:
 *         type: object
 *         required:
 *           - rut
 *           - dv
 *           - name
 *           - firstLastname
 *           - secondLastname
 *           - email
 *           - birthdate
 *           - roleId
 *         properties:
 *           rut:
 *             type: number
 *             example: 12345678
 *             description: Chilean RUT number (without DV)
 *           dv:
 *             type: string
 *             example: "K"
 *             description: RUT verification digit
 *           name:
 *             type: string
 *             example: "Name"
 *           firstLastname:
 *             type: string
 *             example: "FirstLastname"
 *           secondLastname:
 *             type: string
 *             example: "SecondLastname"
 *           email:
 *             type: string
 *             format: email
 *             example: "juan.email@test.com"
 *           password:
 *             type: string
 *             format: password
 *             example: "987654321"
 *           birthdate:
 *             type: string
 *             format: date
 *             example: "1990-05-20"
 *           roleId:
 *             type: string
 *             example: ID of the role associated
 *           createdAt:
 *             type: string
 *             format: date-time
 */
export {}