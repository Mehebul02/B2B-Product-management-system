import React, { useState } from "react";
import { Button, Modal } from "antd";
import { IoMdNotifications } from "react-icons/io";

const notifications = [
  {
    id: 1,
    email: "terch@gmail.com",
    referenceId: "PC/RE/II915011/2506",
  },
  {
    id: 2,
    email: "terch@gmail.com",
    referenceId: "PC/RE/II915011/2506",
  },
  {
    id: 3,
    email: "terch@gmail.com",
    referenceId: "PC/RE/II915011/2506",
  },
];

const Notification: React.FC = () => {
  const [open, setOpen] = useState(false);

  const showModal = () => {
    setOpen(true);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <>
      <Button onClick={showModal} shape="circle" size="large">
        <IoMdNotifications className="text-2xl" />
      </Button>

      <Modal
        title={null}
        open={open}
        onCancel={handleCancel}
        footer={null}
        width={400}
        closeIcon={false}
        style={{ top: 60 }}
        bodyStyle={{ padding: 0 }}
      >
        <div className="space-y-3 p-2">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-md px-4 py-3 flex flex-col space-y-1 font-roboto"
            >
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 font-medium">Email</span>
                <span className="text-sm text-gray-700">{item.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 font-medium">Reference ID</span>
                <span className="text-sm text-gray-700">{item.referenceId}</span>
              </div>
              <div className="flex justify-end gap-2 mt-3 font-roboto" >
                <Button
                  style={{
                    backgroundColor: "#facc15",
                    borderColor: "#facc15",
                    color: "#000",
                    fontWeight: "500",
                    fontFamily: "Roboto, sans-serif",
                  }}
                >
                  Accept Now
                </Button>
                <Button danger ghost>
                  Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
};

export default Notification;
