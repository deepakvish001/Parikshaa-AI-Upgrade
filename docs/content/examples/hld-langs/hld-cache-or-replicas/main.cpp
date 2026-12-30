//@ frac

// What the site must carry. Every name is the one in the statement.
struct Need {
    long long reads, writes, server_rps, db_rps, db_ms, limit_ms, server_price, gb_price, replica_price, budget;
    vector<pair<long long, long long>> hits;  // rows of gb, percent
};

struct Design {
    long long servers, cache_gb, replicas;
};

struct Result {
    Frac server_busy, db_busy;
    optional<Frac> read_ms;  // empty when the database cannot keep up
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    //> // TODO: work the design out from need ~ return Design{1, 0, 0};
    long long load = need.reads + need.writes;
    long long servers = (load * 100 + 70 * need.server_rps - 1) / (70 * need.server_rps);
    optional<Design> best;
    long long price = LLONG_MAX;
    for (auto [gb, percent] : need.hits) {
        for (long long replicas = 0; replicas <= 50; replicas++) {
            Design design{servers, gb, replicas};
            auto held = report(need, design);
            if (held.size() == 4 && held[1].second && held[2].second) {
                long long cost = simulate(need, design).cost;
                if (cost < price) price = cost, best = design;
                break;
            }
        }
    }
    if (price > need.budget) return nullopt;
    return best;
    //<
}

// ---- The simulator. The judge runs your design in the same one. ----
// What the site does at its peak with this design. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    long long hit = 0;
    for (auto [gb, percent] : need.hits)
        if (gb <= d.cache_gb) hit = max(hit, percent);
    Frac from_db(need.reads * (100 - hit), 100);
    Result m;
    m.server_busy = Frac(need.reads + need.writes, d.servers * need.server_rps);
    m.db_busy = (from_db / Frac(max(1LL, d.replicas)) + Frac(need.writes)) / Frac(need.db_rps);
    if (m.db_busy < Frac(1)) m.read_ms = Frac(2) + from_db * Frac(need.db_ms) / (Frac(1) - m.db_busy) / Frac(need.reads);
    m.cost = d.servers * need.server_price + d.cache_gb * need.gb_price + d.replicas * need.replica_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.servers < 1 || d.servers > 500 || d.cache_gb < 0 || d.cache_gb > 512 || d.replicas < 0 || d.replicas > 50) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"servers", m.server_busy <= Frac(70, 100)},
        {"database", m.db_busy <= Frac(80, 100)},
        {"read_time", m.read_ms && *m.read_ms <= Frac(need.limit_ms)},
        {"cost", m.cost <= need.budget},
    };
}

//@ json

Need read(const Json& j) {
    Need n{j.num("reads"), j.num("writes"), j.num("server_rps"), j.num("db_rps"), j.num("db_ms"), j.num("limit_ms"), j.num("server_price"), j.num("gb_price"), j.num("replica_price"), j.num("budget"), {}};
    for (const Json& row : j.list("hits")) n.hits.push_back({row.at(0).num(), row.at(1).num()});
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = plan(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"servers\": " << d->servers << ", \"cache_gb\": " << d->cache_gb << ", \"replicas\": " << d->replicas << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
