import { useEffect, useState } from 'react';

const MOCK_STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'CSE', marks: 89 },
  { id: 2, name: 'Priya Nair', department: 'IT', marks: 94 },
  { id: 3, name: 'Rohan Verma', department: 'ECE', marks: 82 },
  { id: 4, name: 'Sneha Reddy', department: 'CSE', marks: 91 },
];

function DataProvider({ render }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const reload = () => {
    setLoading(true);
    setTimeout(() => {
      setData(MOCK_STUDENTS);
      setLoading(false);
    }, 350);
  };

  useEffect(() => {
    reload();
  }, []);

  return render({ data, loading, reload });
}

export default DataProvider;
