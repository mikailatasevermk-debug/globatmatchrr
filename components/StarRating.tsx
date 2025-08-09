export default function StarRating({ stars=5 }:{ stars?: number }){
  return (
    <div aria-label={`${stars} star rating`} className="flex gap-1">
      {Array.from({length:5}).map((_,i)=> (
        <span key={i} className={i<stars? "text-yellow-500":"text-slate-300"}>★</span>
      ))}
    </div>
  )
}
