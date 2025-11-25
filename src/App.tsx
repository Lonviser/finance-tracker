import { useState } from 'react'
import { TransactionForm } from './components/TransactionForm/TransactionForm'
import { ITransaction } from './types/transaction'

import './App.css'


function App() {
  const [count, setCount] = useState(0);
const [transactions, setTransactions] = useState<ITransaction[]>([]);

  const addTransaction = (transactionData: Omit<ITransaction, 'id'>) => {
    // Создаем объект вручную
    const newTransaction: ITransaction = {
      id: Date.now().toString(),
      amount: transactionData.amount,
      type: transactionData.type,
      category: transactionData.category,
      date: transactionData.date,
      description: transactionData.description
    };

    // Добавляем в массив
    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);

    console.log('Добавлена транзакция:', newTransaction);
  };

  return (
    <>
      <div className='app'>
        <h1>Учёт финансов</h1>
        <TransactionForm onSubmit={addTransaction} />
      </div>
    </>
  )
}

export default App
