import React, { useId } from 'react'
import "tailwindcss";

const Inputbox = ({
    className,
    label,
    Amount,
    onAmountChange,
    onCurrencyChange,
    CurrencyOption = [],
    selectedCurrency = "usd",
    AmountDisable = false,
    CurrencyDisable = false


}) => {
    const inputId = useId()
    return (
        <>
            <div className={`bg-white p-3 text-sm flex  ${className}  `} >
                <div className='w-1/2 '>
                    <label htmlFor={inputId} className='text-black/40 inline-block mb-2 '> {label}</label>
                    <input
                        type="number"
                        id={inputId}
                        disabled={AmountDisable}
                        value={Amount}
                        onChange={(e) => { onAmountChange && onAmountChange(Number(e.target.value)) }}
                        className="w-full outline-none bg-amber-300 py-1.5"
                        placeholder={Amount} />
                </div>
                <div className="w-1/2 flex  justify-end text-right flex-wrap ">
                    <p className='text-black/45 mb-2 w-full '>Currency Type</p>

                    <select className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none "
                        value={selectedCurrency}
                        disabled={CurrencyDisable}
                        onChange={(e) => { onCurrencyChange && onCurrencyChange(e.target.value) }}>
                        {CurrencyOption.map((currency) =>
                        (
                            <option key={currency} value={currency}>{currency} </option>
                        ))}
                    </select>

                </div>
            </div>
        </>
    )
}

export default Inputbox
