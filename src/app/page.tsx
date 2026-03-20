import { Button } from '@/components/ui/button';
import React from 'react'

function HomePage() {
  return (
    <div className='p-5 flex flex-col gap-5'>
      <h1>HomePage</h1>
      <Button className='w-max' variant={'default'}>Click me</Button>
    </div>
  );
}

export default HomePage