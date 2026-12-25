import java.io.*;
import java.util.*;

public class Main {
    // roads[j] is {u, v, w}; bank holds k crossings. Return the k nearest-partner times.
    static long[] nearestPartner(int n, int[][] roads, int[] bank) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2]});
            adj.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long[] dist = new long[n + 1];
        Arrays.fill(dist, Long.MAX_VALUE / 4);
        int[] owner = new int[n + 1];
        Arrays.fill(owner, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        for (int i = 0; i < bank.length; i++) {
            dist[bank[i]] = 0;
            owner[bank[i]] = i;
            heap.add(new long[] {0, bank[i]});
        }
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > dist[x]) continue;
            for (int[] e : adj.get(x)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    owner[e[0]] = owner[x];
                    heap.add(new long[] {d + e[1], e[0]});
                }
            }
        }
        long[] best = new long[bank.length];
        Arrays.fill(best, -1);
        for (int[] r : roads) {
            int a = owner[r[0]], b = owner[r[1]];
            if (a != b) {  // viz: road
                long total = dist[r[0]] + r[2] + dist[r[1]];
                if (best[a] < 0 || total < best[a]) best[a] = total;
                if (best[b] < 0 || total < best[b]) best[b] = total;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        int[][] roads = new int[m][3];
        for (int j = 0; j < m; j++)
            for (int t = 0; t < 3; t++) roads[j][t] = in.nextInt();
        int[] bank = new int[k];
        for (int i = 0; i < k; i++) bank[i] = in.nextInt();
        long[] best = nearestPartner(n, roads, bank);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < k; i++) out.append(best[i]).append(i + 1 < k ? " " : "");
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
