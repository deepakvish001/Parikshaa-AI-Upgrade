import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N, P, LIMIT = 0;

    // 1 if parcels a..a+m-1 are heavier than b..b+m-1, -1 if lighter, 0 if equal.
    static int weigh(int a, int b, int m) {
        if (++asked > LIMIT) {
            System.out.println("Too many weighings");
            System.exit(0);
        }
        if (m < 1 || Math.min(a, b) < 1 || (long) Math.max(a, b) + m - 1 > N || Math.abs(a - b) < m) {
            System.out.println("Bad weighing");
            System.exit(0);
        }
        if (a <= P && P - a < m) return 1;
        if (b <= P && P - b < m) return -1;
        return 0;
    }

    // Return the number of the heavy parcel, or 0 if there is none.
    static int heavyParcel(int n) {
        int lo = 1, hi = n, none = 1;
        while (hi - lo + 1 + none > 1) {
            int total = hi - lo + 1 + none;  // viz: total
            if (total == 2 && none == 1) {
                int other = lo > 1 ? 1 : 2;
                return weigh(lo, other, 1) == 1 ? lo : 0;
            }
            long third = 1;
            while (3 * third < total) third *= 3;
            int m = (int) ((total - third + 1) / 2);
            int result = weigh(lo, lo + m, m);  // viz: weigh
            if (result == 1) {
                hi = lo + m - 1;
                none = 0;
            } else if (result == -1) {
                lo += m;
                hi = lo + m - 1;
                none = 0;
            } else {
                lo += 2 * m;
            }
        }
        return none == 1 ? 0 : lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        P = in.nextInt();
        for (long power = 1; power < N + 1L; power *= 3) LIMIT++;
        System.out.println(heavyParcel(N));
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
