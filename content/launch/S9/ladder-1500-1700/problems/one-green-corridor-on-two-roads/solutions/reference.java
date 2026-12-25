import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = 1000000000000000000L;

    static long[] search(int[][][] adj, int start) {
        long[] dist = new long[adj.length];
        Arrays.fill(dist, FAR);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        dist[start] = 0;
        heap.add(new long[] {0, start});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > dist[x]) continue;
            for (int[] e : adj[x]) {
                if (d + e[0] < dist[e[1]]) {
                    dist[e[1]] = d + e[0];
                    heap.add(new long[] {d + e[0], e[1]});
                }
            }
        }
        return dist;
    }
    // roads[j] is {u, v, w}. Return the smallest time from 1 to n, or -1.
    static long fastestRun(int n, int[][] roads) {
        int[] degree = new int[n + 1];
        for (int[] r : roads) {
            degree[r[0]]++;
            degree[r[1]]++;
        }
        int[][][] adj = new int[n + 1][][];
        for (int x = 0; x <= n; x++) adj[x] = new int[degree[x]][];
        for (int[] r : roads) {
            adj[r[0]][--degree[r[0]]] = new int[] {r[2], r[1]};
            adj[r[1]][--degree[r[1]]] = new int[] {r[2], r[0]};
        }
        long[] head = search(adj, 1);
        long[] tail = search(adj, n);
        long best = head[n];
        for (int x = 1; x <= n; x++) {
            Arrays.sort(adj[x], (p, q) -> Integer.compare(p[0], q[0]));
            long inMin = FAR, outMin = FAR;
            for (int[] e : adj[x]) {
                int w = e[0], y = e[1];
                inMin = Math.min(inMin, head[y]);
                outMin = Math.min(outMin, tail[y]);
                long total = w + Math.min(inMin + tail[y], head[y] + outMin);  // viz: pair
                best = Math.min(best, total);
            }
        }
        return best < FAR ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int j = 0; j < m; j++)
            for (int t = 0; t < 3; t++) roads[j][t] = in.nextInt();
        System.out.println(fastestRun(n, roads));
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
