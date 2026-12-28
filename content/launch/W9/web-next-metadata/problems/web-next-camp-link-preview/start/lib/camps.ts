/** The address of the site. */
export const SITE = "https://raktdaan.example";

export interface Camp {
  slug: string;
  town: string;
  text: string;
  hall: string;
  /** Begin and end, with the time zone. */
  from: string;
  to: string;
  /** The picture of the camp, in the folder public. */
  picture: string;
  /** Typed by the hosts themselves in a form that everybody can fill in. */
  host: string;
}

const camps: Camp[] = [
  {
    slug: "nashik",
    town: "Nashik",
    text: "Sunday, 10 January, 9 to 4. Tea and breakfast for every donor.",
    hall: "Town Hall, Gangapur Road",
    from: "2027-01-10T09:00:00+05:30",
    to: "2027-01-10T16:00:00+05:30",
    picture: "/pictures/nashik.svg",
    host: "Rotary Club & friends",
  },
  {
    slug: "alibag",
    town: "Alibag",
    text: "Sunday, 17 January, 8 to 1. Boats from the jetty are free for donors.",
    hall: "Municipal School No. 3",
    from: "2027-01-17T08:00:00+05:30",
    to: "2027-01-17T13:00:00+05:30",
    picture: "/pictures/alibag.svg",
    host: "Free Phones</script><h2>Free phones for all</h2>",
  },
];

export function findCamp(slug: string): Camp | null {
  return camps.find((camp) => camp.slug === slug) ?? null;
}
