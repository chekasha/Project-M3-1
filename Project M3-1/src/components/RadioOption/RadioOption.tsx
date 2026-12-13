
import React, { type ReactNode } from 'react'
import s from './RadioOption.module.css'

interface Props {
    name: string,
    checked: boolean,
    value: string,
    label: string,
    logoSrc: {
        firstLogo: string,
        secondLogo?: string
    }
    logoAlt: {
        firstLogo: string,
        secondLogo?: string
    }
    children?: ReactNode
}

export default function RadioOption({ name, checked, value, label }: Props) {
  return (
    <div className={s.radioBtn}>
        <label>
            <input 
                type='radio' 
                name={name}
                value={value}
                checked={checked}
            />

            <span>{label}</span>
        </label>
    </div>
  )
}
export default function PaymentForm() {

    const [ paymentMethod, setPaymentMethod ] = useState('card')

  return (
    <form>
        <h2>Payment Method</h2>
        <p>Please enter your payment method</p>

        <RadioOption 
            name='payment' 
            value='card' 
            label='Credit Card' 
            checked={paymentMethod === 'card'}
            onChange={setPaymentMethod}
        />
        
        <RadioOption 
            name='payment' 
            value='paypal' 
            label='PayPal' 
            checked={paymentMethod === 'paypal'}
            onChange={setPaymentMethod}
        />
        
        <RadioOption 
            name='payment' 
            value='bitcoin' 
            label='Bitcoin' 
            checked={paymentMethod === 'bitcoin'}
            onChange={setPaymentMethod}
            

        />
    </form>