import "./HomePage.css";
import Button from '@/components/ui/button';

export default function CoreStenght() {
  return (
    <section className='relative'>
        <div className='c-container'>
            <div className='grid grid-cols-12 py-20'>
                <div className='col-span-6'>
                    <div className='core-stranght-left'>
                        <h2 className="header-font font-bold leading-[1.1]">Core Strength & Commitment </h2>
                        <div className="mt-6">
                            <Button text="Contact us" className="common-btn-one" />
                        </div>
                    </div>
                </div>
                <div className='col-span-6'>
                    <div className='core-stranght-right pl-5'>
                        <p className="common-font leading-[1.1] -tracking-2 mt-4 w-3/4">Committed Staff, Steady Track Record, Consistent Client Base, Pioneer in respective works,nearly 15 years in the business,Focused on growth and meeting it target,Compact company with a professional outlook.</p>
                        <p className="common-font leading-[1.1] -tracking-2 mt-4 w-3/4">Completing jobs within time and cost (completed a number of jobs successfully ahead of schedule ) Adapting to clients specific need.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
