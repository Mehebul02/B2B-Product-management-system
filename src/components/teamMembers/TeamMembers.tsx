/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Table, Button, Dropdown, Menu, Tag } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  MoreOutlined,
} from "@ant-design/icons";
import Swal from "sweetalert2";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";

interface UserData {
  key: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

const initialUsers: UserData[] = [
  {
    key: "1",
    name: "John Spn",
    email: "abs@gmail.com",
    role: "Agent",
    status: "Active",
  },
  {
    key: "2",
    name: "John Spn",
    email: "abs@gmail.com",
    role: "Agent",
    status: "Inactive",
  },
  {
    key: "3",
    name: "John Spn",
    email: "abs@gmail.com",
    role: "Agent",
    status: "Active",
  },
];

const TeamMembers: React.FC = () => {
  const [users, setUsers] = useState<UserData[]>(initialUsers);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<UserData | null>(null);

  const handleDelete = async (key: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this user?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      setUsers(users.filter((user) => user.key !== key));
      Swal.fire("Deleted!", "The user has been deleted.", "success");
    }
  };

  const handleAddUser = (data: Omit<UserData, "key">) => {
    const newUser: UserData = {
      key: Date.now().toString(),
      ...data,
    };
    setUsers([...users, newUser]);
    setIsAddModalVisible(false);
  };

  const handleEditUser = (data: Omit<UserData, "key">) => {
    if (editingUser) {
      const updatedUser: UserData = { ...editingUser, ...data };
      setUsers(
        users.map((user) =>
          user.key === editingUser.key ? updatedUser : user
        )
      );
      setEditingUser(null);
    }
    setIsEditModalVisible(false);
  };

  const columns = [
    {
      title: "User Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "Active" ? "green" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: UserData) => (
        <Dropdown
          trigger={["click"]}
          overlay={
            <Menu>
              <Menu.Item
                key="edit"
                icon={<EditOutlined />}
                onClick={() => {
                  setEditingUser(record);
                  setIsEditModalVisible(true);
                }}
              >
                Edit User
              </Menu.Item>
              <Menu.Item
                key="delete"
                icon={<DeleteOutlined />}
                onClick={() => handleDelete(record.key)}
              >
                Delete User
              </Menu.Item>
            </Menu>
          }
        >
          <Button icon={<MoreOutlined />} type="text" />
        </Dropdown>
      ),
    },
  ];

  return (
    <div className="max-w-8xl mx-auto bg-white p-6 shadow-2xl">
      <h1 className="text-3xl font-bold text-center mb-4 lg:mb-0">Team Members</h1>
      <div className="flex justify-end mb-6">
        <Button
          style={{
            backgroundColor: "#000",
            borderColor: "#4F46E5",
            color: "#fff",
          }}
          icon={<PlusOutlined />}
          onClick={() => setIsAddModalVisible(true)}
        >
          Add User
        </Button>
      </div>

    <div style={{ overflowX: "auto" }} className='!max-w-[85vw]' >
  <Table
    columns={columns}
    dataSource={users}
    pagination={false}
    className="custom-ant-table"
    scroll={{ x: true }}
    style={{ minWidth: 900 }}
  />
</div>


      <AddUserModal
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onSubmit={handleAddUser}
      />

      <EditUserModal
        visible={isEditModalVisible}
        onClose={() => setIsEditModalVisible(false)}
        onSubmit={handleEditUser}
        user={editingUser}
      />
    </div>
  );
};

export default TeamMembers;
