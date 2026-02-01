import logo from './logo.svg';
import './App.css';
import './index.css';

import { Boolean } from './boolean';
import { Container, Row, Containerfluid, Col, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faAddressBook } from "@fortawesome/free-regular-svg-icons";
import { faFacebook, faGithub, faInstagram, faTiktok, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { useState } from 'react';
import { getRandomNumber } from "./counterHelper";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { text } from '@fortawesome/fontawesome-svg-core';
function App() {
  let [data, setData] = useState([]);
  let [filterValue, setFilterValue] = useState("All");
  let [editIndex, setEditIndex] = useState(null)
  let [input, setInput] = useState("")
  function formData(e) {
    e.preventDefault()
    let selectedValue = e.target.selected.value;
    let inputValue = e.target.input.value;
    if (!inputValue) return toast.error("Enter a item");
    if (selectedValue === "Select your Option") return toast.error("Select Category");
    if (data.some((item) => item.text.includes(inputValue))) return toast.error("Already Declared")
    console.log(selectedValue, inputValue)
    setData([...data, { text: inputValue, selectedValue: selectedValue }])
    e.target.input.value = "";
  }
  let filterdArray = data.filter((item, index) => {
    if (filterValue === "All") return item;
    if (filterValue === "Food") return item.selectedValue === "food";
    if (filterValue === "Budget") return item.selectedValue === "budget";
    if (filterValue === "Travel") return item.selectedValue === "travel";
    if (filterValue === "Education") return item.selectedValue === "Education";
  })
  function deleteItem(i) {
    let filter = data.filter((item, index) => i !== index)
    setData(filter)
  }
  function editItem(indexItem, item) {
    setEditIndex(indexItem)
    setInput(item.text)
  }
  function saveItem(index) {
    let Arrays = data.map((item, i) => {
      return i === index ? { ...item, text: input } : item;
    })
    console.log(Arrays)
    console.log(input)
    setData(Arrays)
    setEditIndex(null)
  }
  return (
    <div className='parent'>
      <ToastContainer position='top-center' />
      <h1 style={{ marginBottom: "20px" }}>React Item Manager</h1>
      <form onSubmit={formData} >
        <input type="text" name='input' placeholder='Enter Your Item' /><select required name='selected'><option disabled selected>Select your Option</option><option value="food">Food</option> <option value="travel">Travel</option> <option value="budget">Budget</option><option value="Education">Education</option></select>
        <button>Save</button>
      </form>
      <div className='btn'>
        <button className={filterValue === "All" ? "btnactive" : ""} onClick={() => setFilterValue("All")}>All</button>
        <button className={filterValue === "Food" ? "btnactive" : ""} onClick={() => setFilterValue("Food")}>Food</button>
        <button className={filterValue === "Budget" ? "btnactive" : ""} onClick={() => setFilterValue("Budget")}>Budget</button>
        <button className={filterValue === "Travel" ? "btnactive" : ""} onClick={() => setFilterValue("Travel")}>Travel</button>
        <button className={filterValue === "Education" ? "btnactive" : ""} onClick={() => setFilterValue("Education")}>Education</button>
      </div>
      <ul className='scroll'>
        {
          filterdArray.map((item, index) => {
            return <div className='li' key={index}>
              {
                index === editIndex ?
                  <>
                    <input value={input} type='text' onChange={(e) => setInput(e.target.value)} />
                    <button onClick={() => saveItem(index)}>Save</button>

                  </>
                  : <>
                    <li>
                      {item.text}
                    </li>
                    <div>
                      <button onClick={() => deleteItem(index)}>Delete</button>
                      <button onClick={() => editItem(index, item)}>Edit</button>
                    </div>
                  </>
              }
            </div>
          })
        }
      </ul>
    </div>

  )
}
export default App;

