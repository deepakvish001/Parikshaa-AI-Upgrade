import java.io.*;
import java.util.*;

public class Main {
    // d[i] is the door (1..n) of the parcel on shelf i+1. Return {total, s}.
    static long[] bestTurn(int n, int[] d) {
        int[] cnt = new int[n];
        int[] pre = new int[2 * n + 1];
        for (int i = 0; i < n; i++) cnt[((d[i] - 1 - i) % n + n) % n]++;
        for (int k = 0; k < 2 * n; k++) pre[k + 1] = pre[k] + cnt[k % n];
        int half = n / 2, far = (n + 1) / 2 + 1;
        long total = 0;
        for (int x = 0; x < n; x++) total += (long) cnt[x] * Math.min(x, n - x);
        long best = total;
        int turn = 0;
        for (int s = 1; s < n; s++) {
            int p = s - 1;
            int cheaper = pre[p + half + 1] - pre[p + 1];
            int dearer = cnt[p];
            if (far < n) dearer += pre[p + n] - pre[p + far];
            total += dearer - cheaper;  // viz: turn
            if (total < best) {
                best = total;
                turn = s;
            }
        }
        return new long[] {best, turn};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        long[] answer = bestTurn(n, d);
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
