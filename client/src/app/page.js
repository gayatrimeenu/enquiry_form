"use client"
import axios from "axios";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

export default function Home() {
  let [currentId, setCurrentId] = useState(null)
  let [enquiryList, setEnquiryList] = useState([])
  let [name, setName] = useState('')
  let [email, setEmail] = useState('')
  let [phone, setPhone] = useState('')

  let saveEnquiry = (event) => {
    event.preventDefault();
    let obj = {
      name,
      email,
      phone
    }

    if (currentId) {
      axios.put(`http://localhost:8000/enquiry/update/${currentId}`, obj)
        .then((res) => res.data)
        .then((finalData) => {
          if (finalData.status) {
            toast.success(finalData.message)
            setName('')
            setEmail('')
            setPhone('')
            setCurrentId(null)
            getProduct()
          }
        })
    }
    else {
      axios.post('http://localhost:8000/enquiry/save', obj)
        .then((res) => res.data)
        .then((finalData) => {
          if (finalData.status) {
            toast.success(finalData.message)
            setName('')
            setEmail('')
            setPhone('')
            getProduct()
          }
        })
    }

  }

  let getProduct = () => {
    axios.get(`http://localhost:8000/enquiry/view`)
      .then((res) => res.data)
      .then((finalData) => {
        setEnquiryList(finalData.data)
      })
  }

  useEffect(() => {
    getProduct()
  }, [])


  let deleteRow = (deletId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:8000/enquiry/delete/${deletId}`)
          .then((res) => res.data)
          .then((finalData) => {

            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success"
            });

            getProduct()
          })
      }
    });
  }


  let getsingleData = (id) => {
    setCurrentId(id)
    axios.get(`http://localhost:8000/enquiry/single/${id}`)
      .then((res) => res.data)
      .then((finalData) => {
        console.log(finalData.data)
        setName(finalData.data.name)
        setEmail(finalData.data.email)
        setPhone(finalData.data.phone)
      })
  }



  return (
    <div className="container mx-auto p-6">
      <ToastContainer />
      <div className="flex flex-col md:flex-row gap-6">
        {/* Form Section */}
        <div className="w-full md:w-1/2 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-6 text-black">Contact Form</h2>
          <form onSubmit={saveEnquiry} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 text-gray-600 shadow-sm focus:border-blue-500 p-2 focus:ring-blue-500"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm  text-gray-600 focus:border-blue-500 p-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm  text-gray-600 focus:border-blue-500 focus:ring-blue-500 p-2"
                placeholder="Enter your phone number"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {currentId ? "Update" : "Submit"}
            </button>
          </form>
        </div>

        {/* Table Section */}
        <div className="w-full md:w-1/2 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-6 text-black">Contact List</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {enquiryList.length >= 1 ?
                  enquiryList.map((items, index) => {
                    return (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{index + 1}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{items.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{items.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{items.phone}</td>
                        <td className="px-6 py-4 whitespace-nowrap space-x-2">
                          <button onClick={() => getsingleData(items._id)} className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 text-sm">
                            Edit
                          </button>
                          <button onClick={() => deleteRow(items._id)} className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 text-sm">
                            Delete
                          </button>
                        </td>
                      </tr>
                    )
                  })
                  :
                  <tr>
                    <td>
                      No data found
                    </td>
                  </tr>
                }

                {/* Add more rows as needed */}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
