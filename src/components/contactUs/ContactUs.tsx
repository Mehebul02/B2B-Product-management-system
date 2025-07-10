'use client';

import React from 'react';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { Input, Button, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import Image from 'next/image';
import phoneImage from '@/assets/contact/contact.png'; // Replace with actual path

const { TextArea } = Input;

type FormData = {
  name: string;
  company: string;
  email: string;
  subject: string;
  message: string;
};

const ContactPage: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = (data) => {
    console.log('Form Data:', data);
    reset();
  };

  return (
    <div className="min-h-screen  px-4 py-16 flex items-center justify-center">
      <div className="w-full max-w-8xl bg-white grid md:grid-cols-2 rounded-lg overflow-hidden ">
        {/* Left side - Form */}
        <div className="p-8 md:p-12">
          <h2 className="text-[22px] md:text-[26px] font-semibold text-[#1a1a1a] font-roboto">
            Get in Touch with Our Team
          </h2>
          <p className="text-[#6b7280] text-[14px] leading-6 mt-2 mb-6 font-roboto">
            Need assistance with your B2B requirements? Our experienced team is here to help with
            product enquiries, pricing questions, and technical support. We’re committed to providing
            prompt, professional service to support your business needs.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-roboto text-[#1a1a1a] mb-1">Your name</label>
              <Controller
                control={control}
                name="name"
                rules={{ required: 'Name is required' }}
                render={({ field }) => (
                  <Input size="large" {...field} />
                )}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-roboto text-[#1a1a1a] mb-1">Company name</label>
              <Controller
                control={control}
                name="company"
                rules={{ required: 'Company name is required' }}
                render={({ field }) => (
                  <Input size="large" {...field} />
                )}
              />
              {errors.company && <p className="text-red-500 text-sm">{errors.company.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-roboto text-[#1a1a1a] mb-1">Email Address</label>
              <Controller
                control={control}
                name="email"
                rules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter a valid email',
                  },
                }}
                render={({ field }) => (
                  <Input size="large" {...field} />
                )}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-roboto text-[#1a1a1a] mb-1">Subject</label>
              <Controller
                control={control}
                name="subject"
                rules={{ required: 'Subject is required' }}
                render={({ field }) => (
                  <Input size="large" {...field} />
                )}
              />
              {errors.subject && <p className="text-red-500 text-sm">{errors.subject.message}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-roboto text-[#1a1a1a] mb-1">Your message</label>
              <Controller
                control={control}
                name="message"
                rules={{ required: 'Message is required' }}
                render={({ field }) => (
                  <TextArea rows={4} {...field} />
                )}
              />
              {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
            </div>

            {/* Attachment */}
            <div>
              <label className="block text-sm font-roboto text-[#1a1a1a] mb-1">Attachment</label>
              <Upload>
                <Button icon={<UploadOutlined />}>Upload</Button>
              </Upload>
            </div>

            {/* Submit Button */}
            <Button
              type="primary"
              htmlType="submit"
              className="bg-[#FFD02C] hover:bg-[#facc15] text-black font-semibold px-6 py-1.5 rounded-md mt-2"
            >
              Send Message
            </Button>
          </form>
        </div>

        {/* Right side - Image */}
        <div className="bg-[#FFD02C] flex items-center justify-center p-6">
          <Image
            src={phoneImage}
            alt="Contact Phone"
            width={360}
            height={360}
            className="object-contain rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
