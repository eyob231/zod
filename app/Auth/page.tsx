"use client"
import {z} from 'zod'
import {useForm} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const userFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

type User = z.infer<typeof userFormSchema>

export default function Auth(){
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm<User>({
    mode: 'onChange',
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const onSubmit = (data: User) => {
    console.log(data)
    reset()
    // Handle form submission here
  }

  return(
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Method 1: Using register (recommended) */}
      <input 
        type="email" 
        placeholder="email" 
        {...register('email')} 
      />
      {errors.email && <span>{errors.email.message}</span>}
      
      {/* Method 2: Using setValue (if you need manual control) */}
      <input 
        type="password" 
        placeholder="password" 
        onChange={(e) => setValue('password', e.target.value)} 
      />
      {errors.password && <span>{errors.password.message}</span>}
      
      <button type="submit">Submit</button>
      
    </form>
  )
}