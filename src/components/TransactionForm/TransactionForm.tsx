import { useState } from "react";

interface TransactionFormProps {
  onSubmit: (transaction: Omit<ITransaction, 'id'>) => void;
}

export const TransactionForm = ({ onSubmit }: TransactionFormProps) => {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent)=>{
    e.preventDefault();

    const newTransaction = {
      amount: Number(amount),
      type: type,
      category : category,
      date: date || new Date().toISOString().split('T')[0],
      description: description,
    };

    onSubmit(newTransaction);

    setAmount('');
    setType('expense');
    setCategory('');
    setDate('');
    setDescription('');
    }
  }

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

      <div>
        <label htmlFor="type">Тип операции</label>
        <select
          value={type}
          id="type"
          onChange={(e) => setType(e.target.value as 'income' | 'expense')}
        >
          <option value="expense">Расход</option>
          <option value="income">Доход</option> {/* ИСПРАВЛЕНО */}
        </select>
      </div>

      <div>
        <label htmlFor="category">Категория</label>
        <input
          type="text"
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="date">Дата</label>
        <input
          type="date"
          id="date" 
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="description">Описание</label>
        <textarea // ИСПРАВЛЕНО: textarea вместо input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>


      <button type="submit">Добавить</button>
    </form>
  );
};