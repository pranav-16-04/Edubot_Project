import React, { useState } from 'react';
import { useStudentStore } from './store/studentStore';
import { useNavigate } from '@tanstack/react-router';
import SuccessModal from './SuccessModal'; // adjust path as needed



const AddStudent = () => {
  const navigate = useNavigate();
  const addStudent = useStudentStore((state) => state.addStudent);
  const [formData, setFormData] = useState({
    studentId: '',
    fullName: '',
    gender: '',
    personalEmail: '',
    institutionEmail: '',
    contact: '',
    dob: '',
    batch: '',
    program: '',
    organization: '',
    apsche: '',
    isActive: false,
    generatePassword: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [key: string]: string } = {};

    if (!formData.studentId) newErrors.studentId = 'Student ID is required.';
    if (!formData.fullName) newErrors.fullName = 'Full name is required.';
    if (!formData.gender) newErrors.gender = 'Gender is required.';
    if (!formData.personalEmail) newErrors.personalEmail = 'Personal email is required.';
    if (!formData.dob) newErrors.dob = 'Date of Birth is required.';
    if (!formData.contact) newErrors.contact = 'Contact is required.';
    if (!formData.batch) newErrors.batch = 'Batch is required.';
    if (!formData.organization) newErrors.organization = 'Organization is required.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.personalEmail && !emailRegex.test(formData.personalEmail)) {
      newErrors.personalEmail = 'Invalid email format.';
    }

    if (formData.institutionEmail && formData.institutionEmail !== '' && !emailRegex.test(formData.institutionEmail)) {
      newErrors.institutionEmail = 'Invalid institution email format.';
    }

    const phoneRegex = /^\+?[0-9]{10,13}$/;
    if (formData.contact && !phoneRegex.test(formData.contact)) {
      newErrors.contact = 'Invalid contact number.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      addStudent({
      id: formData.studentId,
      name: formData.fullName,
      email: formData.personalEmail,
      mentor: 'Chloe', // or formData.mentor if you extend it
      organization: formData.organization,
      program: formData.program, // Or add a new input
      status: formData.isActive ? 'Active' : 'Inactive',
    });

    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="tw-max-w-5xl tw-w-full tw-pr-12" style={{ paddingLeft: '17px' }}>

    <div className="tw-pr-6 tw-text-sm tw-text-gray-800">
      {/* Header */}
      <div className="tw-mb-4 tw-flex tw-justify-between tw-items-center tw-flex-wrap">

        <div className="tw-bg-[#F9FAFB] tw-px-6 tw-py-3 tw-rounded-md tw-shadow-sm tw-mb-4">
  <div className="tw-flex tw-items-center tw-space-x-3">
    <div className="tw-text-base tw-font-semibold">Student</div>
    <div className="tw-text-sm tw-text-gray-500"><a href="/" className="tw-text-indigo-600 hover:tw-underline">Home</a> &gt;  <a href="/students" className="tw-text-indigo-600 hover:tw-underline">Student</a>  &gt; <a href="/students/add" className="tw-text-indigo-600 hover:tw-underline">Add Student</a></div>
  </div>
</div>

  <a href="#" className="tw-text-indigo-600 tw-text-sm tw-font-medium hover:tw-underline">
    Data Import/Export
  </a>
</div>


      {/* Tag Course/Program */}
        <div className="tw-bg-white tw-shadow-sm tw-rounded-md tw-p-4 tw-mb-5">
        <label htmlFor="tag-course" className="tw-font-medium">
            Tag Course or Program
        </label>
        <div className="tw-relative tw-mt-2">
            <span className="tw-absolute tw-left-3 tw-top-1/2 tw--translate-y-1/2 tw-text-gray-400">
            🔍
            </span>
            <input
            type="text"
            id="tag-course"
            name='program'
            value={formData.program}
            onChange={handleChange}
            placeholder="Search Course or Program"
            className="tw-w-full tw-rounded-full tw-border tw-py-2 tw-pl-10 tw-pr-4 tw-outline-none focus:tw-ring-2 focus:tw-ring-indigo-300"
            />
        </div>
        </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="tw-bg-white tw-p-6 tw-rounded-md tw-shadow">
        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-4">
          <div>
            <label className="tw-font-medium">Student ID</label>
            <input
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
              placeholder="AB12456"
            />
            {errors.studentId && <p className="tw-text-red-500 tw-text-xs">{errors.studentId}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Gender</label>
            <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

            {errors.gender && <p className="tw-text-red-500 tw-text-xs">{errors.gender}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
              placeholder="Full name"
            />
            {errors.fullName && <p className="tw-text-red-500 tw-text-xs">{errors.fullName}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Primary Email ID (Personal)</label>
            <input
              name="personalEmail"
              value={formData.personalEmail}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
              placeholder="yourname@gmail.com"
            />
            {errors.personalEmail && <p className="tw-text-red-500 tw-text-xs">{errors.personalEmail}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Institution Email ID (Optional)</label>
            <input
              name="institutionEmail"
              value={formData.institutionEmail}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
              placeholder="yourname@xyz.edu"
            />
            {errors.institutionEmail && <p className="tw-text-red-500 tw-text-xs">{errors.institutionEmail}</p>}
          </div>

          <div>
            <label className="tw-font-medium">DOB</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
            />
            {errors.dob && <p className="tw-text-red-500 tw-text-xs">{errors.dob}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Contact</label>
            <input
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
              placeholder="+91-XXXXXX"
            />
            {errors.contact && <p className="tw-text-red-500 tw-text-xs">{errors.contact}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Batch</label>
            <select
              name="batch"
              value={formData.batch}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
            >
              <option value="">Select Batch</option>
              <option>Batch 1</option>
              <option>Batch 2</option>
            </select>
            {errors.batch && <p className="tw-text-red-500 tw-text-xs">{errors.batch}</p>}
          </div>

          <div>
            <label className="tw-font-medium">Organization</label>
            <select
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
            >
              <option value="">Select Organization</option>
              <option>XYZ organization</option>
              <option>ABC college</option>
            </select>
            {errors.organization && <p className="tw-text-red-500 tw-text-xs">{errors.organization}</p>}
          </div>

          <div>
            <label className="tw-font-medium">APSCHE</label>
            <select
              name="apsche"
              value={formData.apsche}
              onChange={handleChange}
              className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
            >
              
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        </div>

        {/* Checkboxes */}
        <div className="tw-mt-4 tw-flex tw-flex-col md:tw-flex-row tw-gap-4 tw-items-start md:tw-items-center">
          <label className="tw-inline-flex tw-items-center tw-gap-2">
            <input
              type="checkbox"
              name="generatePassword"
              checked={formData.generatePassword}
              onChange={handleChange}
            />
            <span>Generate new password and notify user immediately</span>
          </label>

          <div className="tw-flex tw-items-center tw-gap-4">
            <label className="tw-inline-flex tw-items-center tw-gap-2">
              <input
                type="radio"
                name="isActive"
                value="true"
                checked={formData.isActive === true}
                onChange={() => setFormData((prev) => ({ ...prev, isActive: true }))}
              />
              Active
            </label>
            <label className="tw-inline-flex tw-items-center tw-gap-2">
              <input
                type="radio"
                name="isActive"
                value="false"
                checked={formData.isActive === false}
                onChange={() => setFormData((prev) => ({ ...prev, isActive: false }))}
              />
              Inactive
            </label>
          </div>
        </div>

        <p className="tw-text-xs tw-text-gray-500 tw-mt-3">All fields are mandatory*</p>

        <button
          type="submit"
          className="tw-mt-4 tw-bg-indigo-700 tw-text-white tw-px-4 tw-py-2 tw-rounded hover:tw-bg-indigo-800"
        >
          Submit
        </button>
      </form>

      {submitted && (
        <SuccessModal
          email={formData.personalEmail}
          onClose={() => {
            setSubmitted(false);
            navigate({ to: '/students' });
          }}
        />
      )}
    </div>
    </div>
  );
};

export default AddStudent;
