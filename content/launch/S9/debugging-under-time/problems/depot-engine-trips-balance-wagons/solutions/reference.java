import java.io.*;
import java.util.*;

public class Main {
    // tracks[i] = {u, v, w} with yards from 1. Return the smallest loaded kilometres.
    static long loadedKm(int n, int k, int[] extra, int[][] tracks) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] t : tracks) {
            near.get(t[0]).add(new int[] {t[1], t[2]});
            near.get(t[1]).add(new int[] {t[0], t[2]});
        }
        int[] up = new int[n + 1];
        int[] cost = new int[n + 1];
        int[] order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            for (int[] e : near.get(x)) {
                if (e[0] != up[x]) {
                    up[e[0]] = x;
                    cost[e[0]] = e[1];
                    order[size++] = e[0];
                }
            }
        }
        long[] side = new long[n + 1];
        for (int i = 0; i < n; i++) side[i + 1] = extra[i];
        long total = 0;
        for (int i = n - 1; i > 0; i--) {
            int x = order[i];
            long trips = (Math.abs(side[x]) + k - 1) / k;
            total += trips * cost[x];  // viz: track
            side[up[x]] += side[x];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] extra = new int[n];
        for (int i = 0; i < n; i++) extra[i] = in.nextInt();
        int[][] tracks = new int[n - 1][3];
        for (int i = 0; i < n - 1; i++)
            for (int j = 0; j < 3; j++) tracks[i][j] = in.nextInt();
        System.out.println(loadedKm(n, k, extra, tracks));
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
