export default function MembershipForm() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-200 via-blue-50 to-cyan-100 py-12 px-4 print:bg-white">
      
      <div className="max-w-6xl mx-auto">

        {/* Header Banner */}
        <div className="relative bg-linear-to-r from-blue-800 via-blue-700 to-cyan-600 text-white rounded-t-3xl shadow-2xl overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

          <div className="relative p-10 text-center space-y-2">
            <h1 className="text-4xl font-bold tracking-wide">
              Cities Foundation
            </h1>
            <p className="text-lg opacity-90 tracking-wider">
              For the Nation, For the People
            </p>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="bg-white shadow-md text-sm text-gray-600 px-8 py-4 flex flex-wrap justify-between gap-4">
          <span>📍 Block-D, Sec-12, Pallabi, Mirpur, Dhaka</span>
          <span>📞 +880 1917-262399</span>
          <span>✉ citiesfoundation365@gmail.com</span>
        </div>

        {/* Form Card */}
        <div className="bg-white/90 backdrop-blur-xl shadow-2xl rounded-b-3xl p-10 border border-white/40">

          <h2 className="text-3xl font-semibold text-gray-800 border-b pb-4 mb-8 tracking-wide">
            Membership Application Form
          </h2>

          <form className="space-y-8">

            {/* Personal Info */}
            <SectionTitle title="Personal Information" />

            <div className="grid md:grid-cols-2 gap-8">
              <Input label="Full Name" name="fullName" />
              <Input label="Father's Name" name="fatherName" />
              <Input label="Mother's Name" name="motherName" />
              <Input label="Date of Birth" type="date" name="dob"  />
              <Input label="Blood Group" name="bloodGroup" />
              <Input label="NID / Birth Certificate No" name="nid"  />
            </div>

            <Input label="Permanent Address" name="permanentAddress"  />
            <Input label="Present Address" name="presentAddress"  />

            <div className="grid md:grid-cols-2 gap-8">
              <Input label="Mobile Number" name="phone"  />
              <Input label="Email" type="email" name="email" />
              <Input label="Educational Qualification" name="education"  />
              <Input label="Occupation" name="occupation" />
            </div>

            {/* Motivation */}
            <SectionTitle title="Motivation" />
            <Textarea label="Why do you want to join Cities Foundation?" />

            {/* Organization */}
            <SectionTitle title="Organization Affiliation" />
            <div className="flex gap-10">
              <Radio label="Yes" name="org" />
              <Radio label="No" name="org" />
            </div>

            {/* Membership Type */}
            <SectionTitle title="Type of Membership" />
            <div className="flex flex-wrap gap-10">
              <Checkbox label="General Member" />
              <Checkbox label="Lifetime Member" />
              <Checkbox label="Advisory Member" />
            </div>

            <Input label="Membership Fee" name="fee"  />

            {/* Declaration */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-inner">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                Declaration
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                I hereby declare that the information provided is true and correct.
                I agree to follow the mission, rules, and objectives of Cities Foundation
                and contribute positively to society.
              </p>
            </div>

       

            {/* Submit Button */}
            <div className="text-center pt-10 print:hidden">
              <button
                type="submit"
                className="px-12 py-4 bg-linear-to-r from-blue-800 to-cyan-600 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 tracking-wide"
              >
                Submit Application
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}


/* COMPONENTS */

function SectionTitle({ title }) {
  return (
    <h3 className="text-xl font-semibold text-gray-700 border-l-4 border-blue-600 pl-4">
      {title}
    </h3>
  );
}

function Input({ label, type = "text", name }) {
  const isEmail = type === "email";
  const isPhone = name === "phone";

  const placeholderMap = {
    fullName: "Enter your full name",
    fatherName: "Enter father's name",
    motherName: "Enter mother's name",
    dob: "Select your date of birth",
    bloodGroup: "e.g. A+, O-, AB+",
    nid: "Enter NID or Birth Certificate No",
    permanentAddress: "Enter permanent address",
    presentAddress: "Enter present address",
    phone: "01XXXXXXXXX or +8801XXXXXXXXX",
    email: "example@gmail.com",
    education: "Enter highest qualification",
    occupation: "Enter your occupation",
    fee: "Enter membership fee amount",
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-2">
        {label}
      </label>

      <input
        type={type}
        name={name}
        required
        placeholder={placeholderMap[name] || `Enter ${label}`}
        pattern={
          isEmail
            ? "[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"
            : isPhone
            ? "^(\\+8801[3-9]\\d{8}|01[3-9]\\d{8})$"
            : undefined
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        invalid:border-red-500 invalid:ring-red-400
        transition duration-300 outline-none shadow-sm hover:shadow-md"
      />

      {isEmail && (
        <p className="text-xs text-gray-500 mt-1">
          Enter a valid email (example@gmail.com)
        </p>
      )}

      {isPhone && (
        <p className="text-xs text-gray-500 mt-1">
          Format: 01XXXXXXXXX or +8801XXXXXXXXX
        </p>
      )}
    </div>
  );
}

function Textarea({ label }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-2">
        {label}
      </label>
      <textarea
        rows="4"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        transition duration-300 outline-none shadow-sm hover:shadow-md"
      />
    </div>
  );
}

function Checkbox({ label }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input
        type="checkbox"
        className="w-5 h-5 accent-blue-600 transition"
      />
      <span className="text-gray-700 group-hover:text-blue-700 transition">
        {label}
      </span>
    </label>
  );
}

function Radio({ label, name }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input
        type="radio"
        name={name}
        className="w-5 h-5 accent-blue-600"
      />
      <span className="text-gray-700 group-hover:text-blue-700 transition">
        {label}
      </span>
    </label>
  );
}

