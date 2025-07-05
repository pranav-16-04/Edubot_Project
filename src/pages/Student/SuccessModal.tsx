// components/SuccessModal.tsx
import React from 'react';

type Props = {
  email: string;
  onClose: () => void;
};

const SuccessModal = ({ email, onClose }: Props) => {
  return (
    <div className="tw-fixed tw-inset-0 tw-bg-black/30 tw-flex tw-items-center tw-justify-center tw-z-50">
      <div className="tw-bg-white tw-rounded-md tw-shadow-lg tw-p-6 tw-w-full tw-max-w-md tw-text-center tw-relative">
        <button
          onClick={onClose}
          className="tw-absolute tw-top-2 tw-right-3 tw-text-gray-500 hover:tw-text-gray-800"
        >
          ✕
        </button>

        <div className="tw-text-green-600 tw-text-4xl">✔</div>
        <h2 className="tw-text-lg tw-font-semibold tw-mt-3">Student Authentication</h2>
        <p className="tw-text-sm tw-mt-2 tw-text-gray-600">
          We will share a link at <span className="tw-font-semibold">{email}</span>.<br />
          Student can click the link to reset password.
        </p>

        <button
          onClick={onClose}
          className="tw-mt-4 tw-bg-indigo-700 tw-text-white tw-px-6 tw-py-2 tw-rounded-md hover:tw-bg-indigo-800"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
