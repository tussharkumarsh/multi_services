"use client";
import { getJson } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { Facts, SearchForm, Status } from "../ui";

type Bank = Record<"BANK" | "BRANCH" | "ADDRESS" | "CITY" | "DISTRICT" | "STATE" | "IFSC", string> & {
  MICR: string | null; SWIFT: string | null; CONTACT: string | null; NEFT: boolean; RTGS: boolean; IMPS: boolean; UPI: boolean;
};
const load = (q: string, s: AbortSignal) => getJson<Bank>(`https://ifsc.razorpay.com/${encodeURIComponent(q)}`, s);

export function IfscTool() {
  const [q, setQ] = useParam("q");
  const { data, error, loading, retry } = useLookup(load, q);
  return (
    <>
      <SearchForm label="IFSC code" placeholder="HDFC0000001" value={q} button="Branch dekhiye" onSearch={setQ} maxLength={11}
        pattern="[A-Za-z]{4}0[A-Za-z0-9]{6}" title="11 akshar: 4 letters, phir 0, phir 6 letters ya numbers"
        clean={(s) => s.toUpperCase()} hint="Cheque book ya passbook par 11 akshar ka code likha hota hai." />
      <Status loading={loading} error={error} retry={retry} />
      {data && (
        <section className="result">
          <p className="headline">{data.BANK}</p>
          <Facts rows={[
            ["Branch", data.BRANCH], ["Pata", data.ADDRESS], ["Sheher", data.CITY], ["District", data.DISTRICT], ["State", data.STATE],
            ["MICR", data.MICR], ["SWIFT", data.SWIFT], ["Phone", data.CONTACT],
            ["Suvidhayein", (["NEFT", "RTGS", "IMPS", "UPI"] as const).filter((k) => data[k]).join(", ")],
          ]} />
        </section>
      )}
    </>
  );
}
