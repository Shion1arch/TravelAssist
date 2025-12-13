import React from "react";

const PlaceCard = ({
  name,
  subtitle,
  image,
  duration,
  rating,
  onExplore,
}) => {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-200">
      <div className="relative h-40 overflow-hidden rounded-3xl rounded-b-none">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/40 via-slate-900/5 to-transparent opacity-80" />

        {duration && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-white/80 text-slate-700 backdrop-blur border border-slate-200/80">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {duration}
          </div>
        )}

        {rating && (
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] bg-slate-900/90 text-white flex items-center gap-1">
            <span>★</span>
            <span>{rating}</span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
          {subtitle && (
            <p className="text-xs text-slate-500 truncate">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center justify-between pt-1 text-xs">
          <button
            onClick={onExplore}
            className="px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition"
          >
            Explore with a guide
          </button>
          <button className="text-slate-500 hover:text-slate-900">
            Details
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent group-hover:border-sky-200 group-hover:bg-gradient-to-br from-sky-50/70 via-transparent to-amber-50/70 transition-all" />
    </article>
  );
};

export default PlaceCard;
