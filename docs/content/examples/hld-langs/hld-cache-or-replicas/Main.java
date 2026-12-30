/** What the site must carry. Every name is the one in the statement. */
class Need {
    long reads, writes, server_rps, db_rps, db_ms, limit_ms, server_price, gb_price, replica_price, budget;
    long[][] hits; // rows of gb, percent
}

class Design {
    final long servers, cacheGb, replicas;

    Design(long servers, long cacheGb, long replicas) {
        this.servers = servers;
        this.cacheGb = cacheGb;
        this.replicas = replicas;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        //> // TODO: work the design out from need ~ return new Design(1, 0, 0);
        long load = need.reads + need.writes;
        long servers = (load * 100 + 70 * need.server_rps - 1) / (70 * need.server_rps);
        Design best = null;
        long price = Long.MAX_VALUE;
        for (long[] row : need.hits) {
            for (int replicas = 0; replicas <= 50; replicas++) {
                Design design = new Design(servers, row[0], replicas);
                Map<String, Boolean> held = Simulator.report(need, design);
                if (held.getOrDefault("database", false) && held.get("read_time")) {
                    long cost = Simulator.simulate(need, design).cost;
                    if (cost < price) {
                        price = cost;
                        best = design;
                    }
                    break;
                }
            }
        }
        return price > need.budget ? null : best;
        //<
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac serverBusy, dbBusy;
    Frac readMs; // null when the database cannot keep up
    long cost;
}

class Simulator {
    /** What the site does at its peak with this design. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        long hit = 0;
        for (long[] row : need.hits) if (row[0] <= design.cacheGb) hit = Math.max(hit, row[1]);
        Frac fromDb = new Frac(need.reads * (100 - hit), 100);
        Result m = new Result();
        m.serverBusy = new Frac(need.reads + need.writes, design.servers * need.server_rps);
        m.dbBusy = fromDb.over(Math.max(1, design.replicas)).plus(need.writes).over(need.db_rps);
        if (m.dbBusy.below(1)) m.readMs = fromDb.times(need.db_ms).over(new Frac(1).minus(m.dbBusy)).over(need.reads).plus(2);
        m.cost = design.servers * need.server_price + design.cacheGb * need.gb_price + design.replicas * need.replica_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 1 || d.servers > 500 || d.cacheGb < 0 || d.cacheGb > 512 || d.replicas < 0 || d.replicas > 50) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.serverBusy.atMost(new Frac(70, 100)));
        out.put("database", m.dbBusy.atMost(new Frac(80, 100)));
        out.put("read_time", m.readMs != null && m.readMs.atMost(need.limit_ms));
        out.put("cost", m.cost <= need.budget);
        return out;
    }
}

//@ frac

//@ json

public class Main {
    static Need read(Json j) {
        Need n = new Need();
        n.reads = j.num("reads");
        n.writes = j.num("writes");
        n.server_rps = j.num("server_rps");
        n.db_rps = j.num("db_rps");
        n.db_ms = j.num("db_ms");
        n.limit_ms = j.num("limit_ms");
        n.server_price = j.num("server_price");
        n.gb_price = j.num("gb_price");
        n.replica_price = j.num("replica_price");
        n.budget = j.num("budget");
        n.hits = j.list("hits").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.plan(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"servers\": " + d.servers + ", \"cache_gb\": " + d.cacheGb + ", \"replicas\": " + d.replicas + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
