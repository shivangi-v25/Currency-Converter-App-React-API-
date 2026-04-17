import React, { useState } from 'react'
import Inputbox from './component/Inputbox'
import useCurrency from './hooks/useCurrency'
<link rel="stylesheet" href="App.css" />

const App = () => {


  const [amount, setAmount] = useState(0)   //inputbox1
  const [from, setFrom] = useState("usd") //label1
  const [To, setTo] = useState("inr")      //label2
  const [CurrencyOption, setCurrencyOption] = useState([])  //array ,both
  const [convertedAmount, setconvertedAmount] = useState(0)   //inputbox2

  const currencyInfo = useCurrency(from)

  const Options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(To)
    setTo(from)
    setconvertedAmount(amount)
    setAmount(amount)
  }
  const converted = () => {
    console.log(To);
    console.log(currencyInfo[To]);

    setconvertedAmount(amount * currencyInfo[To])
  }


  return (
    <>
      <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat ' style={{ backgroundImage: 'url("https://images.pexels.com/photos/35927296/pexels-photo-35927296/free-photo-of-golden-sunset-over-hamilton-s-silhouetted-trees.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")' }}>
        <div className='w-full'>
          <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30 '>
            <form onSubmit={(e) => {
              e.preventDefault();
              converted()
            }}>

              <div className='w-full mb-1'>
                <Inputbox
                  label="From"
                  Amount={amount}
                  CurrencyOption={Options}
                  onCurrencyChange={(currency) => {
                    setFrom(currency)
                  }}
                  selectedCurrency={from}
                  onAmountChange={(amt) => {
                    setAmount(amt)
                  }}


                />
              </div>
              <div className='relative w-full h-0.5'>
                <button type='button' className='absolute left-1/2
                -translate-x-1/2
                -translate-y-1/2 
                border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5'
                  onClick={swap}

                >swap</button>


              </div>
              <div>
                <Inputbox
                  label="To"
                  Amount={convertedAmount}
                  CurrencyOption={Options}
                  onCurrencyChange={(currency) => {
                    setTo(currency)

                  }}
                  selectedCurrency={To}
                  AmountDisable
                />
              </div>
              <button
                type='submit'
                className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'
              >convert {from.toUpperCase()} to {To.toUpperCase()}</button>


            </form>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
