import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef();
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem('password');
        if (passwords) {
            setpasswordArray(JSON.parse(passwords));
        }
    }, [])
    const copyText = (text) => {
        navigator.clipboard.writeText(text);
        toast('🦄Copied to Clipboard!');
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value, id: uuidv4()})
    }
    const savePassword = () => {
        if (form.site.length > 3 && form.username.length > 3&& form.password.length > 3) {
            setpasswordArray([...passwordArray, {...form}])
            localStorage.setItem("password", JSON.stringify([...passwordArray, {...form}]))
            console.log([...passwordArray, {...form}])
            setform({site: "", username: "", password: "" });
        } else {
            toast('Password not saved!')
        }
    }
    const deletePassword = (id) => {
        let c = confirm("Do you really want to delete this password")
        if (c) {
            console.log("Deleting password with id", id);
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("password", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
    }
    const editPassword = (id) => {
        console.log("editing password with id", id);
        let i = 0;
        for ( i = 0; i < passwordArray.length; i++) {
            if (passwordArray[i].id === id) {
                break;
            }
        }
        setform(passwordArray[i]);
        setpasswordArray(passwordArray.filter(item => item.id !== id))
        // localStorage.setItem("password", JSON.stringify(passwordArray.filter(item => item.id !== id)))
    }
    const showPassword = () => {
        if (ref.current.src.includes("icons/eye-stroke-rounded.svg")) {
            ref.current.src = '../icons/view-off-stroke-rounded.svg';
            passwordRef.current.type = "text";
        }
        else {
            ref.current.src = "../icons/eye-stroke-rounded.svg"
            passwordRef.current.type = "password";
        }
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />
            {/* Same as */}
            <ToastContainer />
            <div className="p-3 md:myContainer min-h-[84.2vh]">
                <h1 className='text-4xl font-bold text-center'>
                    <span className="text-green-700">&lt;</span>
                    Pass
                    <span className="text-green-700">OP/&gt;</span></h1>
                <p className='text-green-900 text-lg text-center'>Your Own Password Manager</p>
                <div className="flex md:flex-row flex-col p-4 text-black gap-4 items-center">
                    <input value={form.site} onChange={handleChange} className="rounded-full border w-full border-green-500 p-4 py-1" type="text" placeholder='Enter website url' name="site" />
                    <div className="flex w-full justify-between gap-4">
                        <input value={form.username} onChange={handleChange} className="rounded-full border w-full border-green-500 px-3 py-1" placeholder='Enter username' type="text" name="username" />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} className="rounded-full border w-full border-green-500 px-3 py-1" placeholder='Enter password' type="password" name="password" />
                            <span className='absolute cursor-pointer right-[15px] top-[11px]' onClick={showPassword}>
                                <img ref={ref} className='' width="20" src="../icons/eye-stroke-rounded.svg" alt="" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex gap-2 border border-green-900 justify-center items-center bg-green-400 rounded-full px-4 py-2 w-fit hover:bg-green-300'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover">
                        </lord-icon>
                        Save
                    </button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length == 0 && <div>No passwords to show</div>}
                    {passwordArray.length != 0 &&
                        <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                            <thead className='bg-green-800 text-white'>
                                <tr>
                                    <th className='py-2' >Site</th>
                                    <th className='py-2' >Username</th>
                                    <th className='py-2' >Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={item.id}>

                                        <td className=" py-2 border border-white text-center">
                                            <div className='flex items-center justify-center' >
                                                <a href={item.site} target="_blank">{item.site}</a>
                                                <div className="cursor-pointer size-7" onClick={() => { copyText(item.site) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/depeqmsz.json"
                                                        trigger="hover"
                                                        style={{ width: "20px", height: "20px", paddingTop: "4px", paddingLeft: "3px" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>

                                        <td className=" py-2 border border-white text-center ">
                                            <div className='flex items-center justify-center' >
                                                <span>{item.username}</span>
                                                <div className="cursor-pointer size-7" onClick={() => { copyText(item.username) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/depeqmsz.json"
                                                        trigger="hover"
                                                        style={{ width: "20px", height: "20px", paddingTop: "4px", paddingLeft: "3px" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="py-2 border border-white  ">
                                            <div className='flex items-center justify-center' >
                                                <span>{item.password}</span>
                                                <div className="cursor-pointer size-7" onClick={() => { copyText(item.password) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/depeqmsz.json"
                                                        trigger="hover"
                                                        style={{ width: "20px", height: "20px", paddingTop: "4px", paddingLeft: "3px" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-2 border border-white  text-center">
                                            <span className='cursor-pointer delete' onClick={() => {deletePassword(item.id)}}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/skkahier.json"
                                                    trigger="hover"
                                                    style={{ width: "20px", height: "20px" }}>
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer mx-2 edit' onClick={() => {editPassword(item.id)}}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/sbrtyqxj.json"
                                                    trigger="hover"
                                                    style={{ width: "20px", height: "20px" }}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>
                    }
                </div>
            </div>

        </>
    )
}

export default Manager
