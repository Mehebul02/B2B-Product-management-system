/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { Modal } from "antd";
import { useForm, Controller } from "react-hook-form";

interface EditUserModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  user: any;
}

const EditUserModal: React.FC<EditUserModalProps> = ({
  visible,
  onClose,
  onSubmit,
  user,
}) => {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      email: "",
      role: "",
      status: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset(user);
    }
  }, [user, reset]);

  const handleFormSubmit = (data: any) => {
    onSubmit(data);
    reset();
  };

  return (
    <Modal
      title="Edit Info"
      open={visible}
      onCancel={onClose}
      footer={null}
      className="p-6 max-w-4xl rounded-xl"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block mb-1 text-sm font-medium">User Name</label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                />
              )}
            />
          </div>
          <div className="w-1/2">
            <label className="block mb-1 text-sm font-medium">Email</label>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="email"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                />
              )}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block mb-1 text-sm font-medium">Role</label>
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                />
              )}
            />
          </div>
          <div className="w-1/2">
            <label className="block mb-1 text-sm font-medium">Status</label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                />
              )}
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Action</label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="">Select status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            )}
          />
        </div>

        <div className="flex justify-end pt-4 space-x-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-black text-white rounded  transition"
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditUserModal;
