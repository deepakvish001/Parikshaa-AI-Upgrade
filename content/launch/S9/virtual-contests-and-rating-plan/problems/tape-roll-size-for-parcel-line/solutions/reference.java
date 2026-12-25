import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the tape for parcel i. Return {smallest total, smallest length}.
    static long[] bestRoll(int n, int F, int H, int[] a) {
        int total = 0, longest = 0;
        for (int need : a) {
            total += need;
            longest = Math.max(longest, need);
        }
        int[] last = new int[total + 1];
        int done = 0;
        for (int need : a) {
            done += need;
            last[done] = done;
        }
        for (int x = 1; x <= total; x++) last[x] = Math.max(last[x], last[x - 1]);
        long best = Long.MAX_VALUE;
        int chosen = 0;
        for (int length = longest; length <= total; length++) {
            int rolls = 1;
            for (int at = 0; at < total - length; at = last[at + length]) rolls++;
            long cost = (long) rolls * ((long) length + F) + (long) H * length;
            if (cost < best) {  // viz: try
                best = cost;
                chosen = length;
            }
        }
        return new long[] {best, chosen};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), F = in.nextInt(), H = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = bestRoll(n, F, H, a);
        System.out.println(answer[0] + " " + answer[1]);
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
