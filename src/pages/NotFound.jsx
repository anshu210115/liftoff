import Button from '../components/ui/Button'
import { notFoundImage } from '../assets'

export default function NotFound() {
  return (
    <div className="flex items-start justify-center px-ci pb-sm pt-sl">
      <div className="flex w-full flex-col items-center justify-start text-center">
        <img src={notFoundImage} alt="" width="1200" height="600" className="h-full max-h-[465px] w-full max-w-[754px] object-contain" />
        <h1 className="mb-g7 mt-10">Page not found</h1>
        <div className="mb-10 text-copy">The page you are looking for doesn&apos;t exist or has been moved</div>
        <Button to="/">Back To Home</Button>
      </div>
    </div>
  )
}
