'use client';

import React from 'react';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { Input, Button } from 'antd';
import Image from 'next/image';
import image1 from '@/assets/contact/contact.png'

const { TextArea } = Input;

type FormData = {
  name: string;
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
    console.log('Form Submitted:', data);
    reset();
  };

  return (
    <div className=" flex items-center justify-center   min-h-screen">
      <div className="max-w-8xl w-full bg-white rounded-xl   grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left - Form */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-roboto md:text-3xl font-semibold text-[#1a1a1a] mb-2">Let’s Connect</h2>
          <p className="text-[#6b7280] text-sm mb-6 font-roboto leading-relaxed">
            Book your appointment and get connected<br />with our doctor
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-sm font-medium font-roboto text-[#1a1a1a]">Your name</label>
              <Controller
                control={control}
                name="name"
                rules={{ required: 'Name is required' }}
                render={({ field }) => (
                  <Input size="large" className="mt-1" placeholder="Enter your name" {...field} />
                )}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium font-roboto text-[#1a1a1a]">Your email</label>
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
                  <Input size="large" className="mt-1" placeholder="Enter your email" {...field} />
                )}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            {/* Subject */}
            <div>
              <label className="text-sm font-medium font-roboto text-[#1a1a1a]">Subject</label>
              <Controller
                control={control}
                name="subject"
                rules={{ required: 'Subject is required' }}
                render={({ field }) => (
                  <Input size="large" className="mt-1" placeholder="Enter subject" {...field} />
                )}
              />
              {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="text-sm font-medium font-roboto text-[#1a1a1a]">Your message</label>
              <Controller
                control={control}
                name="message"
                rules={{ required: 'Message is required' }}
                render={({ field }) => (
                  <TextArea
                    rows={4}
                    className="mt-1"
                    placeholder="Write your message..."
                    {...field}
                  />
                )}
              />
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
            </div>

            <Button
              type="primary"
              htmlType="submit"
              className="bg-[#ffdc4b] hover:bg-[#fcd638] text-black font-roboto font-semibold w-28 mt-2"
            >
              Submit
            </Button>
          </form>
        </div>

        {/* Right - Image */}
        <div className="flex items-center justify-center">
          <Image
            src={image1}
            alt="Contact Support"
            width={400}
            height={400}
            className="rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
