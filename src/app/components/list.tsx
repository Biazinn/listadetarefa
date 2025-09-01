'use client'

import { useState } from 'react';

export function List() {
  const [newItem, setNewItem] = useState('');
  const [items, setItems] = useState([
    'Estudar',
    'Exercitar',
    'Descansar',
  ]);

  const handleAddItem = () => {
    const trimmed = newItem.trim();
    if (!trimmed) return;
    setItems(prev => [...prev, trimmed]);
    setNewItem('');
  };

  const handleRemoveItem = (indexToRemove: number) => {
    setItems(prev => prev.filter((_, i) => i !== indexToRemove));
  };

  return (
    <div className="w-[100vw] flex flex-row justify-center items-center">
      <div className="justify-center flex flex-col h-[100vh] w-[50vh]">
        <div className="ml-0 flex flex-col">
          <ul className="list-disc pl-6 space-y-2">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between">
                <span>{item}</span>
                <button
                  className="text-sm bg-purple-600 hover:bg-purple-800 rounded px-2 py-1"
                  onClick={() => handleRemoveItem(idx)}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-row mt-4 gap-3 items-center justify-center">
          <input
            className="border border-gray-300 rounded-md p-2 mt-4 w-full"
            type="text"
            placeholder="Adicionar novo item"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddItem();
            }}
          />
          <button
            className="bg-purple-700 text-white rounded-md p-2 mt-4"
            onClick={handleAddItem}
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
