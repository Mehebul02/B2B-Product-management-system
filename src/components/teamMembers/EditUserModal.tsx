/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { Modal, Button, Input, Select } from "antd";
import { useForm, Controller } from "react-hook-form";

const { Option } = Select;

interface EditUserModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  user: any;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ visible, onClose, onSubmit, user }) => {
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
    <Modal title="Edit Info" open={visible} onCancel={onClose} footer={null}>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="flex gap-4">
          <div className="w-1/2">
            <label>User Name</label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => <Input {...field} />}
            />
          </div>
          <div className="w-1/2">
            <label>Email</label>
            <Controller
              name="email"
              control={control}
              render={({ field }) => <Input {...field} />}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label>Role</label>
            <Controller
              name="role"
              control={control}
              render={({ field }) => <Input {...field} />}
            />
          </div>
          <div className="w-1/2">
            <label>Status</label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => <Input {...field} />}
            />
          </div>
        </div>

        <div>
          <label>Action</label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select {...field} style={{ width: "100%" }}>
                <Option value="Active">Active</Option>
                <Option value="Inactive">Inactive</Option>
              </Select>
            )}
          />
        </div>

        <div className="flex justify-between pt-4">
          <Button onClick={onClose} danger>
            Cancel
          </Button>
          <Button type="primary" htmlType="submit">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditUserModal;
