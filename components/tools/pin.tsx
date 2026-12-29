"use client";
import { getJson, UserError } from "@/lib/api";
import { useLookup, useParam } from "@/lib/use-lookup";
import { SearchForm, Status } from "../ui";

type Office = { Name: string; BranchType: string; DeliveryStatus: string; District: string; State: string; Pincode: string };
type Reply = { Status: string; PostOffice: Office[] | null }[];

async function load(q: string, signal: AbortSignal) {
  const kind = /^\d{6}$/.test(q) ? "pincode" : "postoffice";
  const [r] = await getJson<Reply>(`https://api.postalpincode.in/${kind}/${encodeURIComponent(q)}`, signal);
  if (!r?.PostOffice?.length)
    throw new UserError(kind === "pincode" ? `${q} naam ka koi PIN code nahi mila. Number check kijiye.` : `"${q}" naam ka post office nahi mila. Area ka naam English mein likhiye.`);
  return r.PostOffice;
}

export function PinTool() {
  const [q, setQ] = useParam("q");
  const { data, error, loading, retry } = useLookup(load, q);
  const isPin = /^\d{6}$/.test(q);
  return (
    <>
      <SearchForm label="PIN code ya jagah ka naam" placeholder="110001 ya Rohini" value={q} button="Dekhiye" onSearch={setQ}
        clean={(s) => (/^[\d\s]+$/.test(s) ? s.replace(/\s/g, "") : s)} />
      <Status loading={loading} error={error} retry={retry} />
      {data && (
        <section className="result">
          {isPin
            ? <p className="headline">{data[0].District}, {data[0].State}</p>
            : <p className="headline">{data.length} post office mile</p>}
          <div className="scroll">
            <table>
              <thead><tr><th>Post office</th>{!isPin && <><th>PIN</th><th>Jagah</th></>}<th>Type</th><th>Delivery</th></tr></thead>
              <tbody>
                {data.map((o, i) => (
                  <tr key={i}>
                    <th scope="row">{o.Name}</th>
                    {!isPin && <><td>{o.Pincode}</td><td>{o.District}, {o.State}</td></>}
                    <td>{o.BranchType}</td><td>{o.DeliveryStatus === "Delivery" ? "Haan" : "Nahi"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
