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
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        P = in.nextInt();
        for (long power = 1; power < N + 1L; power *= 3) LIMIT++;
        // call heavyParcel(N) and print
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
