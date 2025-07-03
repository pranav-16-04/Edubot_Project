import React, { useState } from 'react';
import { FaEdit } from 'react-icons/fa';
import { Link } from '@tanstack/react-router';
type Student = {
  id: string;
  name: string;
  email: string;
  mentor: string;
  organization: string;
  program: string;
  status: 'Active' | 'Inactive';
};

const studentData: Student[] = [
  {
    id: '1',
    name: 'Scarlett Johansson',
    email: 'scarlettjohansson@gmail.com',
    mentor: 'Chloe',
    organization: 'ABC organization',
    program: 'Programming fundamentals',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Rahul kumar',
    email: 'rahul@gmail.com',
    mentor: 'Diana',
    organization: 'XYZ organization',
    program: 'Python for beginners',
    status: 'Inactive',
  },
  {
    id: '3',
    name: 'Tony Stark',
    email: 'stark@gmail.com',
    mentor: 'Chloe',
    organization: 'XYZ organization',
    program: 'Web Development',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Bruce Wayne',
    email: 'iambatman@gmail.com',
    mentor: 'Diana',
    organization: 'ABC organization',
    program: 'Data Science',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Natasha Romanoff',
    email: 'blackwidow@gmail.com',
    mentor: 'Chloe',
    organization: 'XYZ organization',
    program: 'Machine Learning',
    status: 'Inactive',
  },
  // Add more mock students as needed
];

const FILTER_FIELDS = ['Organization', 'Course / Program', 'Status', 'Name', 'User ID','Email'];
const CONDITIONS = ['Equals to', 'Starts with', 'Contains'];

const ITEMS_PER_PAGE = 5;

const Student = () => {
  const [filterField, setFilterField] = useState('');
  const [filterCondition, setFilterCondition] = useState('Contains');
  const [filterValue, setFilterValue] = useState('');
  const [page, setPage] = useState(1);

  const filtered = studentData.filter((student) => {
    const value = ((): string => {
      switch (filterField) {
        case 'Organization': return student.organization;
        case 'Course / Program': return student.program;
        case 'Status': return student.status;
        case 'Name': return student.name;
        case 'User ID': return student.id;
        case 'Email': return student.email;
        default: return '';
      }
    })().toLowerCase();

    const input = filterValue.toLowerCase();

    if (!filterField || !filterValue) return true;

    switch (filterCondition) {
      case 'Equals to':
        return value === input;
      case 'Starts with':
        return value.startsWith(input);
      case 'Contains':
        return value.includes(input);
      default:
        return true;
    }
  });

  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  return (
    
    <div className="tw-text-sm tw-text-gray-800">
      {/* Header Section */}
      
<div className="tw-bg-[#F9FAFB] tw-px-6 tw-py-3 tw-rounded-md tw-shadow-sm tw-mb-4">
  <div className="tw-flex tw-items-center tw-space-x-3">
    <div className="tw-text-base tw-font-semibold">Student</div>
    <div className="tw-text-sm tw-text-gray-500"><a href="/" className="tw-text-indigo-600 hover:tw-underline">Home</a> &gt;  <a href="/students" className="tw-text-indigo-600 hover:tw-underline">Student</a></div>
  </div>
</div>




{/* Top Action Bar */}
<div className='tw-px-6'>
<div className="tw-flex tw-flex-wrap tw-justify-between tw-items-center tw-mb-4">
  <div className="tw-flex tw-gap-3 tw-items-center">
    <select
      className="tw-border tw-rounded tw-px-2 tw-py-1"
      value={filterField}
      onChange={(e) => setFilterField(e.target.value)}
    >
      <option value="">Filter</option>
      {FILTER_FIELDS.map((f) => (
        <option key={f}>{f}</option>
      ))}
    </select>
    <select
      className="tw-border tw-rounded tw-px-2 tw-py-1"
      value={filterCondition}
      onChange={(e) => setFilterCondition(e.target.value)}
    >
      {CONDITIONS.map((c) => (
        <option key={c}>{c}</option>
      ))}
    </select>
    <input
      type="text"
      className="tw-border tw-rounded tw-px-2 tw-py-1 tw-w-64"
      placeholder="Write"
      value={filterValue}
      onChange={(e) => {
        setFilterValue(e.target.value);
        setPage(1);
      }}
    />
  </div>

  <div className="tw-flex tw-gap-3">
    <a
      href="#"
      className="tw-text-indigo-600 tw-font-medium tw-text-sm tw-hover:underline"
    >
      Data Import/Export
    </a>
    <Link to="/students/add">
      <button className="tw-bg-indigo-700 tw-text-white tw-text-sm tw-px-3 tw-py-2 tw-rounded hover:tw-bg-indigo-800">
        + Add Student
      </button>
    </Link>

  </div>
</div>
      
      {/* Table Display Section */}
      <div className="tw-overflow-x-auto tw-bg-white tw-shadow-md tw-rounded-lg">
        <table className="tw-min-w-full tw-text-left tw-text-sm">
          <thead className="tw-bg-[#ED9121] tw-text-white tw-font-semibold">
            <tr>
              <th className="tw-px-4 tw-py-2">Student ID</th>
              <th className="tw-px-4 tw-py-2">Student Name</th>
              <th className="tw-px-4 tw-py-2">Email Address</th>
              <th className="tw-px-4 tw-py-2">Mentor</th>
              <th className="tw-px-4 tw-py-2">Organization</th>
              <th className="tw-px-4 tw-py-2">Program</th>
              <th className="tw-px-4 tw-py-2">Status</th>
              <th className="tw-px-4 tw-py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((student, idx) => (
              <tr key={idx} className="tw-border-t hover:tw-bg-gray-50 tw-h-14">

                <td className="tw-px-4 tw-py-5">{student.id}</td>
                <td className="tw-px-4 tw-py-3">
  <div className="tw-flex tw-items-center tw-gap-2">
    <img src={`https://i.pravatar.cc/30?u=${student.email}`}
  className="tw-rounded-full tw-w-6 tw-h-6"
/>

    <span>{student.name}</span>
  </div>
</td>

                <td className="tw-px-4 tw-py-5 tw-text-blue-600">{student.email}</td>
                <td className="tw-px-4 tw-py-5">{student.mentor}</td>
                <td className="tw-px-4 tw-py-5">{student.organization}</td>
                <td className="tw-px-4 tw-py-5">{student.program}</td>
                <td className={`tw-px-4 tw-py-2 tw-font-medium ${student.status === 'Active' ? 'tw-text-green-600' : 'tw-text-red-500'}`}>
                  {student.status}
                </td>
                <td className="tw-px-4 tw-py-5">
                  <button title="Edit" className="tw-text-gray-700 hover:tw-text-indigo-600">
                    <FaEdit />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></div>

      <div className="tw-mt-4 tw-flex tw-justify-between tw-items-center">
        <span>Page {page}</span>
        <div className="tw-flex tw-items-center tw-gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="tw-px-2 tw-py-1 tw-border tw-rounded"
          >
            &lt;
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`tw-px-3 tw-py-1 tw-border tw-rounded ${page === i + 1 ? 'tw-bg-gray-300' : ''}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="tw-px-2 tw-py-1 tw-border tw-rounded"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Student;
