import { Router } from 'express';
import { RecordController } from '../../infrastructure/http/controllers/RecordController.js';

export async function buildRecordRoutes(database: any) {
    const router = Router();

    const { RecordRepository } = await import(`../../infrastructure/db/SqlServer/recordRepository.js`);
    const repository = new RecordRepository(database);
    const controller = new RecordController(repository);

    /**
     * @openapi
     * tags:
     *   - name: Records
     *     description: Operations related to records
     * components:
     *     description: Get all Record's user by rut
     */

    /**
     * @openapi
     * /records:
     *   post:
     *     tags:
     *       - Records
     *     summary: Get all records of a patient using the Rut
     *     description: Returns historical records by its patient's Rut.
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *               type: object
     *               required:
     *                 - rutPatient
     *               properties:
     *                 rutPatient:
     *                   type: number
     *                   example: 12345678
     *                   description: Chilean RUT number (without DV)
     *     responses:
     *       200:
     *         description: Records found
     *         content:
     *           application/json:
     *             schema:
     *              $ref: '#/components/schemas/RecordResponse'
     *       404:
     *         description: Records not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.post('/', controller.getAllByRut.bind(controller));

    return router;
}