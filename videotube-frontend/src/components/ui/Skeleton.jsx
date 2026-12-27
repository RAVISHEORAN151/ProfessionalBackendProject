
export default function VideoSkeleton() {
  return (
    <div className="w-full animate-pulse">

      <div className="aspect-video w-full rounded-xl bg-[#2A2840]" />

      <div className="flex gap-3 pt-3">


        <div className="h-10 w-10 shrink-0 rounded-full bg-[#2A2840]" />

        <div className="flex flex-1 flex-col gap-3">

          
          <div className="h-4 w-full rounded bg-[#2A2840]" />
          <div className="h-4 w-3/4 rounded bg-[#2A2840]" />

        
          <div className="h-3 w-1/2 rounded bg-[#2A2840]" />

         
          <div className="h-3 w-2/3 rounded bg-[#2A2840]" />

        </div>
      </div>

    </div>
  );
}
