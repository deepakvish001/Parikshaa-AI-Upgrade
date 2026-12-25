import java.io.*;
import java.util.*;

public class Main {
    static HashMap<Integer, long[]> grouped(int[] v, int[] g, int from, int to) {
        int size = 1 << (to - from);
        int[] mark = new int[size];
        long[] space = new long[size];
        for (int i = from, have = 1; i < to; i++, have *= 2)
            for (int j = 0; j < have; j++) {
                mark[have + j] = mark[j] ^ g[i];
                space[have + j] = space[j] + v[i];
            }
        HashMap<Integer, Integer> count = new HashMap<>();
        for (int x : mark) count.merge(x, 1, Integer::sum);
        HashMap<Integer, long[]> group = new HashMap<>();
        HashMap<Integer, Integer> at = new HashMap<>();
        for (int i = 0; i < size; i++) {
            int x = mark[i];
            long[] list = group.computeIfAbsent(x, key -> new long[count.get(key)]);
            int spot = at.merge(x, 1, Integer::sum) - 1;
            list[spot] = space[i];
        }
        for (long[] list : group.values()) Arrays.sort(list);
        return group;
    }

    // Return the number of accepted picks.
    static long countPicks(int n, long C, int T, int[] v, int[] g) {
        HashMap<Integer, long[]> right = grouped(v, g, n / 2, n);
        int half = n / 2;
        int size = 1 << half;
        int[] mark = new int[size];
        long[] space = new long[size];
        for (int i = 0, have = 1; i < half; i++, have *= 2)
            for (int j = 0; j < have; j++) {
                mark[have + j] = mark[j] ^ g[i];
                space[have + j] = space[j] + v[i];
            }
        long total = 0;
        for (int i = 0; i < size; i++) {
            long[] list = right.get(T ^ mark[i]);
            if (list == null) continue;
            long room = C - space[i];
            int lo = 0, hi = list.length;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (list[mid] <= room) lo = mid + 1;
                else hi = mid;
            }
            total += lo;  // viz: join
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long C = in.nextLong();
        int T = in.nextInt();
        int[] v = new int[n];
        int[] g = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        System.out.println(countPicks(n, C, T, v, g));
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
