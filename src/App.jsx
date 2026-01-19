import { useState } from "react";
import { IoCheckmark, IoCopyOutline, IoEye, IoEyeOff } from "react-icons/io5";
function App() {
  const [visible, setVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [copy, setCopy] = useState(false);
  const [strength, setStrength] = useState("Weak");
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [symbol, setSymbol] = useState(false);
  const [number, setNumber] = useState(false);
  const [length, setLength] = useState(8);
  const [show, setShow] = useState(false);

  const getRandomChar = {
    uppercase: () => String.fromCharCode(65 + Math.floor(Math.random() * 26)),
    lowercase: () => String.fromCharCode(97 + Math.floor(Math.random() * 26)),
    number: () => String.fromCharCode(48 + Math.floor(Math.random() * 10)),
    symbol: () => String.fromCharCode(33 + Math.floor(Math.random() * 15)),
  };
  const calculateStrength = (password) => {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[A-Za-z0-9]/.test(password)) strength++;
    if (strength <= 2) return "Weak";
    if (strength === 3 || strength === 4) return "Medium";
    return "Strong";
  };
  // console.log(getRandomChar.upper);
  const onChangeHandle = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
  };

  const generatePassword = () => {
    console.log("click");
    let charTypes = [];
    if (uppercase) charTypes.push("uppercase");
    if (lowercase) charTypes.push("lowercase");
    if (number) charTypes.push("number");
    if (symbol) charTypes.push("symbol");

    if (charTypes.length === 0) {
      return setPassword("");
    }

    let password = "";

    for (let i = 0; i < length; i++) {
      const type = charTypes[Math.floor(Math.random() * charTypes.length)];

      password += getRandomChar[type]();
    }

    setPassword(password);
    setShow(true);
    setStrength(calculateStrength(password));
  };

  const copyToClip = () => {
    navigator.clipboard.writeText(password);
    setCopy(true);
    setTimeout(() => {
      setCopy(false);
    }, 2000);
  };
  return (
    <div className="min-h-screen w-full justify-center items-center flex bg-gray-900">
      <div className="w-[450px] rounded-xl shadow-lg border-2 border-yellow-400 bg-gray-800 py-8 px-6 m-auto">
        <h1 className="text-center text-2xl text-yellow-300 font-semibold">
          Classic Password Generator
        </h1>
        <div className="w-full mt-8 px-4 h-11 border border-yellow-100 rounded-sm flex items-center">
          <input
            type={visible ? "text" : "password"}
            value={password}
            readOnly
            onChange={onChangeHandle}
            className="text-gray-400 font-semibold w-3/2 focus:shadow-none focus:outline-none"
          />
          {show ? (
            <div className="flex gap-3">
              <button
                onClick={copyToClip}
                className="text-gray-400 font-semibold text-lg cursor-pointer"
              >
                {copy ? <IoCheckmark /> : <IoCopyOutline />}
              </button>
              <button
                onClick={() => setVisible(!visible)}
                className="text-gray-400 font-semibold text-lg cursor-pointer"
              >
                {visible ? <IoEye /> : <IoEyeOff />}
              </button>
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="mt-2 flex w-full text-sm text-gray-300 justify-end">
          <div>
            Strength:
            <span
              className={
                strength === "Weak"
                  ? " text-red-600"
                  : strength === "Medium"
                  ? " text-yellow-500"
                  : " text-green-600"
              }
            >
              {strength}
            </span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 w-full text-yellow-200">
          <label htmlFor="uppercase" className="flex gap-3 items-center mt-4">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={() => setUppercase(!uppercase)}
              className=" bg-gray-500"
            />
            Uppercase
          </label>
          <label htmlFor="lowercase" className="flex gap-3 mt-4 items-center">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={() => setLowercase(!lowercase)}
              className=" bg-gray-500"
            />
            Lowercase
          </label>
          <label htmlFor="symbol" className="flex gap-3 mt-4 items-center">
            <input
              type="checkbox"
              checked={symbol}
              onChange={() => setSymbol(!symbol)}
              className=" bg-gray-500 "
            />
            Symbol
          </label>
          <label htmlFor="number" className="flex gap-3 mt-4 items-center">
            <input
              type="checkbox"
              checked={number}
              onChange={() => setNumber(!number)}
              className=" bg-gray-500"
            />
            Number
          </label>
        </div>
        <div className="w-full flex mt-10">
          <input
            type="number"
            value={length}
            min={6}
            max={20}
            onChange={(e) => setLength(e.target.value)}
            className=" text-gray-400 font-semibold w-full bg-gray-600 h-11 px-4 rounded-sm  focus:shadow-none focus:outline-none"
          />
        </div>
        <div className="w-full flex mt-10">
          <button
            onClick={generatePassword}
            className="w-full h-11 bg-blue-800 text-white rounded-sm cursor-pointer"
          >
            Generate Passsword
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
