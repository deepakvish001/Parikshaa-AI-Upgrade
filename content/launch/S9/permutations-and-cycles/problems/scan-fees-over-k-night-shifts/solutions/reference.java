import java.io.*;
import java.util.*;

public class Main {
    // p[i] and f[i] are given for i = 1..n. Return the n totals.
    static long[] totalFees(int n, int k, int[] p, int[] f) {
        long[] answer = new long[n];
        long[] pre = new long[2 * n + 1];
        boolean[] done = new boolean[n + 1];
        int[] ring = new int[n];
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            int size = 0;
            for (int at = start; !done[at]; at = p[at]) {
                done[at] = true;
                ring[size++] = at;
            }
            for (int i = 0; i < 2 * size; i++) pre[i + 1] = pre[i] + f[ring[i % size]];
            long rounds = k / size;
            int rest = k % size;
            for (int i = 0; i < size; i++) {
                answer[ring[i] - 1] = rounds * pre[size] + pre[i + 1 + rest] - pre[i + 1];  // viz: fee
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] p = new int[n + 1];
        int[] f = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) f[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : totalFees(n, k, p, f)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
