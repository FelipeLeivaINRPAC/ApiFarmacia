import { Router } from 'express';
import { ReservationController } from '../../infrastructure/http/controllers/ReservationController.js';

export async function buildReservationRoutes(database: any) {
    const router = Router();

    const { ReservationRepository } = await import(`../../infrastructure/db/SqlServer/reservationRepository.js`);
    const repository = new ReservationRepository(database);
    const controller = new ReservationController(repository);

    /**
     * @openapi
     * tags:
     *   - name: Reservations
     *     description: Operations related to reservations
     * components:
     *     description: Reservation details
     */

    /**
     * @openapi
     * /reservations/{idReservation}:
     *   post:
     *     tags:
     *       - Reservations
     *     summary: Get reservation of a patient using the Rut
     *     description: Returns historical data by reservation ID
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: idReservation
     *         in: path
     *         required: true
     *         description: ID Reservation
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Reservation found
     *         content:
     *           application/json:
     *             schema:
     *              $ref: '#/components/schemas/ReservationResponse'
     *       404:
     *         description: Reservation not found
     *       401:
     *         description: Unauthorized
     *       403:
     *         description: Forbidden (missing permission)
     */
    router.post('/:idReservation', controller.getById.bind(controller));

    return router;
}