import express, {Request, Response} from 'express';
import { addPayments, deletePayments, IPayment, readPayments, updatePayments } from './service';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

const checkPayments = async () =>  {
    const payments = await readPayments();
    console.log('Payments:', payments);
}

app.post('/payments', async (req: Request, res: Response) => {
    const data = req.body;

    const addData = await addPayments(data as IPayment);

    res.status(201).json({
        message: 'Payment added successfully',
        data: addData
    });
});

app.get('/payments', async (req: Request, res: Response) => {
    const data = await readPayments();
    res.status(200).json({
        message: "Succesful",
        data
    })
});

app.put('/payments/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const payload = req.body;
    const updatedPayment = await updatePayments(id, payload);
    if (!updatedPayment) {
        return res.status(404).json({ message: 'Payment not found' });
    }
    res.status(200).json({
        message: 'Payment updated successfully',
        data: updatedPayment
    });
});

app.delete('/payments/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const success = await deletePayments(id);
    if (!success) {
        return res.status(404).json({ message: 'Payment not found' });
    }
    res.status(200).json({
        message: 'Payment deleted successfully'
    });

});

app.listen(PORT, () => {
    console.log(`Betternship App started on port: ${PORT}`)
});