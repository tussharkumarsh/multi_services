/** One thing that happened on a day of the year. `india` marks those to do with India. */
export type Past = { kind: "event" | "birth" | "death"; year: number; text: string; links: { title: string; url: string }[]; img?: string; india?: true };
