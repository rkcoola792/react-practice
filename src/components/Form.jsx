import { useState } from "react";
function Form() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: {
      city: "",
      area: "",
      pincode: "",
    },
    payment: "",
  });
  console.log(formData);
  return (
    <div className="h-[500px] p-4 flex flex-col items-center w-[50%] mx-auto my-10 border relative ">
      <h1 className="text-xl">Multi Step Form</h1>{" "}
      {currentStep == 1 && (
        <div className="flex flex-col w-full">
          <h1>Personal details</h1>
          <div className="flex flex-col gap-2 my-4">
            <label>Name</label>
            <input
              placeholder
              className="border p-2 rounded"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              value={formData.name}
            ></input>
            <label>Email</label>
            <input
              placeholder
              className="border p-2 rounded"
              type="email"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              value={formData.email}
            ></input>
            <label>Phone Number</label>
            <input
              placeholder
              className="border p-2 rounded"
              type="number"
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              value={formData.phone}
            ></input>
          </div>
        </div>
      )}
      {currentStep == 2 && (
        <div className="flex flex-col w-full my-8">
          <h1>Adrress</h1>
          <div className="flex flex-col gap-2 my-4">
            <label>City</label>
            <input
              placeholder
              value={formData.address.city}
              className="border p-2 rounded"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, city: e.target.value },
                })
              }
            ></input>
            <label>Area</label>
            <input
              placeholder
              value={formData.address.area}
              className="border p-2 rounded"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, area: e.target.value },
                })
              }
            ></input>
            <label>Pincode</label>
            <input
              placeholder
              className="border p-2 rounded"
              value={formData.address.pincode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, pincode: e.target.value },
                })
              }
            ></input>
          </div>
        </div>
      )}
      {currentStep == 3 && (
        <div className="flex flex-col w-full my-8">
          <h1>How would you like to pay</h1>
          <div className="flex flex-col gap-2 my-4">
            <label>UPI</label>
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={formData.payment === "upi"}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  payment: e.target.value,
                })
              }
            ></input>
            <label>Credit Card</label>
            <input
              type="radio"
              name="payment"
              value="credit"
              checked={formData.payment === "credit"}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  payment: e.target.value,
                })
              }
            ></input>
          </div>
        </div>
      )}
      <div className="flex gap-4 absolute bottom-8 right-12">
        <button
          className="h-10 px-12 rounded flex items-center justify-center bg-gray-100"
          onClick={() => setCurrentStep((prev) => (prev > 1 ? prev - 1 : 1))}
        >
          Prev
        </button>
        <button
          className="h-10 px-12 rounded flex items-center justify-center bg-gray-100"
          onClick={() => setCurrentStep((prev) => (prev < 3 ? prev + 1 : 3))}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Form;
