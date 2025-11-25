import { useState } from "react";
import { ITransaction } from "../../types/transaction"; 

interface TransactionFormProps {
  onSubmit: (transaction: Omit<ITransaction, 'id'>) => void;
}

export const TransactionForm = ({ onSubmit }: TransactionFormProps) => {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTransaction = {
      amount: Number(amount),
      type: type,
      category: category,
      date: date || new Date().toISOString().split('T')[0],
      description: description,
    };

    onSubmit(newTransaction);

    setAmount('');
    setType('expense');
    setCategory('');
    setDate('');
    setDescription('');
  }; 

  return (
    <form onSubmit={handleSubmit}>
      <h2>Добавить операцию</h2>
      
      <div>
        <label htmlFor="amount">Сумма</label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>


      <button type="submit">Добавить</button>
    </form>
  );
}; 