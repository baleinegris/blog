import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { jobs } from "../../../assets/constants";

const STAGGER_MS = 200;

// blurbs written as indented template literals in constants.ts would otherwise
// render as markdown code blocks, so strip the indentation the lines share
function dedent(text: string){
    const lines = text.split("\n");
    const indents = lines.slice(1)
        .filter((line) => line.trim() !== "")
        .map((line) => line.match(/^\s*/)![0].length);
    const minIndent = indents.length ? Math.min(...indents) : 0;
    return [lines[0], ...lines.slice(1).map((line) => line.slice(minIndent))].join("\n").trim();
}

export default function Timeline(){
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    // index of each revealed card -> delay before it animates in
    const [revealed, setRevealed] = useState<Record<number, number>>({});

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const newlyVisible = entries
                .filter((entry) => entry.isIntersecting)
                .map((entry) => Number((entry.target as HTMLElement).dataset.index))
                .sort((a, b) => a - b);
            if (newlyVisible.length === 0) return;
            newlyVisible.forEach((i) => observer.unobserve(itemRefs.current[i]!));
            // cards that come into view together animate in one by one, top first
            setRevealed((prev) => {
                const next = { ...prev };
                newlyVisible.forEach((i, order) => { next[i] = order * STAGGER_MS; });
                return next;
            });
        }, { threshold: 0.2 });
        itemRefs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="flex flex-col w-full max-w-6xl mx-auto px-8 mt-12 mb-8">
            <h2 className="text-3xl font-bold mb-10 text-center">Experience</h2>
            {/* one column with the line on the left on small screens; two columns either side of a centred line from md up */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-y-20 md:gap-x-24 pt-12 pl-10 md:pl-0">
            <div className="absolute top-0 bottom-0 left-2 md:left-1/2 w-0.5 -translate-x-1/2 bg-gray-700"/>
            <div className="absolute top-0 left-2 md:left-1/2 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-700"/>
            {jobs.map((job, index) =>
                {
                    const isLeft = index % 2 === 0;
                    const isRevealed = index in revealed;
                    const fade = `transition-all duration-700 ease-out motion-reduce:transition-none ${isRevealed ? "opacity-100" : "opacity-0"}`;
                    const delay = { transitionDelay: `${revealed[index] ?? 0}ms` };
                    // cards slide in towards the line
                    const slide = isRevealed ? "translate-x-0" : isLeft ? "-translate-x-8" : "-translate-x-8 md:translate-x-8";
                    // each card spans two grid rows starting one row below the previous card, so the two sides overlap by half
                    const placement = isLeft ? "md:col-start-1" : "md:col-start-2";
                    const side = isLeft ? "md:left-auto md:-right-14" : "md:-left-14";
                    const connectorSide = isLeft ? "md:left-auto md:-right-12" : "md:-left-12";
                    return (
                    <div className={`relative text-left ${placement} md:[grid-row:var(--row)/span_2]`} style={{ "--row": index + 1 } as React.CSSProperties} key={index} data-index={index} ref={(el) => { itemRefs.current[index] = el; }}>
                        <div className={`absolute top-9 -left-10 ${side} w-4 h-4 rounded-full bg-gray-700 ${fade}`} style={delay}/>
                        <div className={`absolute top-[43px] -left-8 ${connectorSide} w-8 md:w-12 h-0.5 bg-gray-700 ${fade}`} style={delay}/>
                        <div className={`flow-root p-6 bg-gray-900 text-white rounded-lg shadow-lg ${fade} ${slide}`} style={delay}>
                            {/* floated so the blurb wraps underneath the image once it runs past it */}
                            <img src={job.img} className="float-left w-32 h-32 mr-6 mb-2 object-cover bg-white rounded-lg border-2 border-gray-700"/>
                            <div className="flex flex-row flex-wrap justify-between items-start gap-x-4">
                                <div>
                                    <div className="text-[1.5rem] font-bold">{job.title}</div>
                                    <div className="text-[1.1rem] text-gray-400 mb-2">{job.company}</div>
                                </div>
                                <div className="text-[1rem] text-gray-400 whitespace-nowrap pt-2">{job.dates}</div>
                            </div>
                            <div className="timeline-blurb text-[1rem]">
                                <Markdown remarkPlugins={[remarkGfm]}>{dedent(job.blurb)}</Markdown>
                            </div>
                        </div>
                    </div>
                    )
                }
                )}
            </div>
        </div>
    )
}
